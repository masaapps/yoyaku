import assert from "node:assert/strict";
import test from "node:test";

import { getDatabaseHostname } from "../lib/dbDiagnostics";

test("getDatabaseHostname returns only the hostname, never credentials", () => {
  const hostname = getDatabaseHostname(
    "postgresql://someuser:secretpass@ep-red-paper-asjp969b.eu-central-1.aws.neon.tech:5432/neondb"
  );

  assert.equal(hostname, "ep-red-paper-asjp969b.eu-central-1.aws.neon.tech");
  assert.doesNotMatch(hostname, /someuser|secretpass|neondb|5432/);
});

test("getDatabaseHostname returns an empty string when DATABASE_URL is missing", () => {
  assert.equal(getDatabaseHostname(undefined), "");
});

test("getDatabaseHostname returns an empty string for a malformed URL instead of throwing", () => {
  assert.equal(getDatabaseHostname("not-a-valid-url"), "");
});
