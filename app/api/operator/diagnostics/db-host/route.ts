import { NextResponse } from "next/server";

import {
  getOperatorPasswordFromHeader,
  isValidOperatorPassword,
} from "@/lib/operatorAuth";
import { getDatabaseHostname } from "@/lib/dbDiagnostics";

// 本番DBの接続先ホスト名のみを確認するための一時的な診断用エンドポイント。
// 確認が完了次第、このファイルとapp/operator/diagnostics/page.tsxは削除する。
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const password = getOperatorPasswordFromHeader(request);

  if (!(await isValidOperatorPassword(request, password))) {
    return NextResponse.json(
      {
        error: "パスワードが正しくありません。",
      },
      {
        status: 401,
      }
    );
  }

  const hostname = getDatabaseHostname();

  return NextResponse.json(
    { hostname },
    { headers: { "Cache-Control": "no-store" } }
  );
}
