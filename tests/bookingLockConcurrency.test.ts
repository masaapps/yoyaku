import assert from "node:assert/strict";
import test from "node:test";

import { acquireBookingLocks } from "../lib/serverBookingAvailability";

// This test needs a real Postgres connection (the advisory lock behavior
// cannot be meaningfully faked), so it only runs when DATABASE_URL points
// at an isolated test database. It is skipped otherwise (e.g. in the normal
// sandbox/CI run that has no database).
const shouldRun = Boolean(process.env.DATABASE_URL);

test(
  "acquireBookingLocks serializes two concurrent transactions for the same store/date/staff",
  { skip: !shouldRun },
  async () => {
    const { PrismaClient } = await import("@prisma/client");
    const prisma = new PrismaClient();

    try {
      const events: string[] = [];

      async function runWithLock(label: string, holdMs: number, onAcquired?: () => void) {
        await prisma.$transaction(
          async (tx) => {
            await acquireBookingLocks(tx, "store-concurrency-test", "2026-12-25", [
              "田中",
            ]);
            events.push(`${label}:acquired`);
            onAcquired?.();
            await new Promise((resolve) => setTimeout(resolve, holdMs));
            events.push(`${label}:released`);
          },
          { isolationLevel: "Serializable" }
        );
      }

      // Start the slow transaction first, then immediately try a second one
      // for the exact same lock key. If locking works, B cannot acquire
      // until A has fully released, so the order must be A-acquired,
      // A-released, B-acquired, B-released (never interleaved).
      // B is started only after A holds the lock; starting both at once let B
      // win the race occasionally, which made this test flaky (YD-5).
      let markAcquired: () => void = () => {};
      const aHoldsLock = new Promise<void>((resolve) => {
        markAcquired = resolve;
      });
      const a = runWithLock("A", 300, markAcquired);
      await aHoldsLock;
      const b = runWithLock("B", 0);
      await Promise.all([a, b]);

      const acquiredIndex = (label: string) => events.indexOf(`${label}:acquired`);
      const releasedIndex = (label: string) => events.indexOf(`${label}:released`);

      assert.ok(
        releasedIndex("A") < acquiredIndex("B"),
        `expected A to fully release before B acquired the same lock, got: ${events.join(", ")}`
      );
    } finally {
      await prisma.$disconnect();
    }
  }
);

test(
  "acquireBookingLocks does not block two transactions for different staff on the same date",
  { skip: !shouldRun },
  async () => {
    const { PrismaClient } = await import("@prisma/client");
    const prisma = new PrismaClient();

    try {
      const events: string[] = [];

      async function runWithLock(label: string, staff: string, holdMs: number) {
        await prisma.$transaction(
          async (tx) => {
            await acquireBookingLocks(tx, "store-concurrency-test", "2026-12-25", [
              staff,
            ]);
            events.push(`${label}:acquired`);
            await new Promise((resolve) => setTimeout(resolve, holdMs));
            events.push(`${label}:released`);
          },
          { isolationLevel: "Serializable" }
        );
      }

      await Promise.all([
        runWithLock("A", "田中", 300),
        runWithLock("B", "鈴木", 0),
      ]);

      // Different staff member => different lock key => B should be able to
      // acquire and release well before A releases.
      const releasedA = events.indexOf("A:released");
      const releasedB = events.indexOf("B:released");

      assert.ok(
        releasedB < releasedA,
        `expected B (different staff) to finish before A, got: ${events.join(", ")}`
      );
    } finally {
      await prisma.$disconnect();
    }
  }
);
