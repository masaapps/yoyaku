"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

import MobileFrame from "@/components/layout/MobileFrame";
import Card from "@/components/ui/Card";
import OperatorGate from "@/components/operator/OperatorGate";

export default function OperatorDiagnosticsPage() {
  return (
    <MobileFrame>
      <OperatorGate>
        {(password) => <DbHostPanel password={password} />}
      </OperatorGate>
    </MobileFrame>
  );
}

function DbHostPanel({ password }: { password: string }) {
  const [hostname, setHostname] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const hasLoadedRef = useRef(false);

  useEffect(() => {
    if (hasLoadedRef.current) {
      return;
    }
    hasLoadedRef.current = true;

    async function load() {
      try {
        const response = await fetch("/api/operator/diagnostics/db-host", {
          headers: {
            "X-Operator-Password": password,
          },
          cache: "no-store",
        });

        if (!response.ok) {
          setError("読み込みに失敗しました。");
          return;
        }

        const data = (await response.json()) as { hostname: string };
        setHostname(data.hostname);
      } catch {
        setError("読み込みに失敗しました。");
      } finally {
        setIsLoading(false);
      }
    }

    void load();
  }, [password]);

  return (
    <div className="space-y-4 pb-8">
      <Card>
        <p className="text-sm font-bold tracking-widest text-green-800">
          Yoyakus
        </p>
        <h1 className="mt-2 text-2xl font-bold text-stone-900">
          本番DB接続先の確認(一時的な診断用)
        </h1>
        <p className="mt-2 text-sm text-stone-500">
          これは本番データベースの特定作業のための一時的な画面です。パスワードや接続文字列全体は表示されません。
        </p>
        <Link
          href="/operator"
          className="mt-3 inline-block text-sm font-bold text-green-800"
        >
          ← 運営者ページに戻る
        </Link>
      </Card>

      {error ? (
        <div
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-bold text-red-700"
        >
          {error}
        </div>
      ) : (
        <Card>
          {isLoading ? (
            <p className="text-sm text-stone-500">読み込んでいます...</p>
          ) : (
            <p className="break-all text-sm font-bold text-stone-800">
              {hostname || "(取得できませんでした)"}
            </p>
          )}
        </Card>
      )}
    </div>
  );
}
