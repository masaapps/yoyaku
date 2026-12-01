import { getServerSession } from "next-auth";
import type { Store, StoreMemberRole } from "@prisma/client";
import { NextResponse } from "next/server";

import { authOptions } from "@/lib/auth";
import {
  getStoreForAdminSession,
  isStoreResolutionError,
} from "@/lib/currentStore";
import { getMissingEnvironmentKeys } from "@/lib/env";

export async function requireAdminApiSession() {
  const missingAuthKeys = getMissingEnvironmentKeys([
    "NEXTAUTH_SECRET",
  ]);

  if (missingAuthKeys.length > 0) {
    return NextResponse.json(
      {
        error: "認証設定が不足しています。",
      },
      {
        status: 500,
      }
    );
  }

  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    return NextResponse.json(
      {
        error: "管理者ログインが必要です。",
      },
      {
        status: 401,
      }
    );
  }

  return null;
}

type AdminApiStoreResult =
  | {
      response: NextResponse;
      store: null;
      adminUserId: null;
      role: null;
    }
  | {
      response: null;
      store: Store;
      adminUserId: string;
      role: StoreMemberRole;
    };

export async function requireAdminApiStore(): Promise<AdminApiStoreResult> {
  const missingAuthKeys = getMissingEnvironmentKeys([
    "NEXTAUTH_SECRET",
  ]);

  if (missingAuthKeys.length > 0) {
    return {
      response: NextResponse.json(
        {
          error: "認証設定が不足しています。",
        },
        {
          status: 500,
        }
      ),
      store: null,
      adminUserId: null,
      role: null,
    };
  }

  try {
    const adminStore = await getStoreForAdminSession();

    return {
      response: null,
      store: adminStore.store,
      adminUserId: adminStore.adminUserId,
      role: adminStore.role,
    };
  } catch (error) {
    if (isStoreResolutionError(error)) {
      return {
        response: NextResponse.json(
          {
            error: error.message,
          },
          {
            status: error.status,
          }
        ),
        store: null,
        adminUserId: null,
        role: null,
      };
    }

    return {
      response: NextResponse.json(
        {
          error: "管理権限を確認できませんでした。",
        },
        {
          status: 500,
        }
      ),
      store: null,
      adminUserId: null,
      role: null,
    };
  }
}

const ROLE_RANK: Record<StoreMemberRole, number> = {
  STAFF: 0,
  STORE_MANAGER: 1,
  ORGANIZATION_ADMIN: 2,
  PLATFORM_ADMIN: 3,
};

export function hasStoreRoleAtLeast(
  role: StoreMemberRole,
  minimum: StoreMemberRole
): boolean {
  return ROLE_RANK[role] >= ROLE_RANK[minimum];
}
