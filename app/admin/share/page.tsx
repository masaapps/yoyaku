"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import QRCode from "qrcode";

import AdminFrame from "@/components/layout/AdminFrame";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";

type StoreInfo = {
  id: string;
  name: string;
};

function CopyButton({ text, label }: { text: string; label: string }) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    if (!text) {
      return;
    }

    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // クリップボードが使えない環境では何もしない
    }
  }

  return (
    <Button variant="secondary" onClick={handleCopy} disabled={!text}>
      {copied ? "コピーしました" : label}
    </Button>
  );
}

export default function AdminSharePage() {
  const [store, setStore] = useState<StoreInfo | null>(null);
  const [referralUrl, setReferralUrl] = useState("");
  const [qrDataUrl, setQrDataUrl] = useState("");
  const [qrError, setQrError] = useState("");
  const [canShare] = useState(
    () => typeof navigator !== "undefined" && "share" in navigator
  );

  useEffect(() => {
    async function loadStore() {
      const response = await fetch("/api/store", { cache: "no-store" });

      if (!response.ok) {
        return;
      }

      const data = (await response.json()) as StoreInfo;
      setStore(data);

      if (typeof window !== "undefined") {
        setReferralUrl(
          `${window.location.origin}/apply?ref=${encodeURIComponent(data.id)}`
        );
      }
    }

    loadStore();
  }, []);

  useEffect(() => {
    if (!referralUrl) {
      return;
    }

    let cancelled = false;

    QRCode.toDataURL(referralUrl, {
      width: 480,
      margin: 2,
      color: { dark: "#1c3a2e", light: "#ffffff" },
    })
      .then((dataUrl) => {
        if (!cancelled) {
          setQrDataUrl(dataUrl);
          setQrError("");
        }
      })
      .catch(() => {
        if (!cancelled) {
          setQrError("QRコードの生成に失敗しました。");
        }
      });

    return () => {
      cancelled = true;
    };
  }, [referralUrl]);

  const shareMessage = `${
    store?.name ?? "お店"
  }でもYoyakus(予約管理アプリ)を使っています。電話・WhatsApp・アプリ予約をまとめて管理でき、無料で試せます。よかったら見てみてください。`;

  async function handleShare() {
    if (!referralUrl) {
      return;
    }

    try {
      await navigator.share({
        title: "Yoyakus",
        text: shareMessage,
        url: referralUrl,
      });
    } catch {
      // 共有がキャンセルされた場合は何もしない
    }
  }

  return (
    <AdminFrame>
      <div className="space-y-4 pb-8">
        <Link href="/admin" className="block">
          <Button variant="secondary">店舗管理メインへ戻る</Button>
        </Link>

        <Card>
          <p className="text-sm font-bold text-green-800">Yoyakus Admin</p>
          <h1 className="mt-2 text-2xl font-bold text-stone-900">
            Yoyakusを紹介する
          </h1>
          <p className="mt-2 text-sm leading-6 text-stone-600">
            知人の店舗様にYoyakusを紹介できます。以下のリンクから登録いただくと、どの店舗様からのご紹介かが記録されます(現時点では紹介特典はありませんが、今後追加される場合があります)。
          </p>
        </Card>

        <Card className="space-y-3">
          <h2 className="text-lg font-bold text-stone-900">紹介用リンク</h2>

          <div className="break-all rounded-xl border border-stone-200 bg-stone-50 px-4 py-3 text-sm text-stone-700">
            {referralUrl || "読み込み中..."}
          </div>

          <div className="flex flex-wrap gap-2">
            <CopyButton text={referralUrl} label="リンクをコピー" />

            {canShare ? (
              <Button variant="secondary" onClick={handleShare}>
                共有する
              </Button>
            ) : null}
          </div>
        </Card>

        <Card className="space-y-3">
          <h2 className="text-lg font-bold text-stone-900">QRコード</h2>

          {qrDataUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={qrDataUrl}
              alt="紹介用リンクのQRコード"
              className="mx-auto h-48 w-48 rounded-xl border border-stone-200 bg-white p-2"
            />
          ) : (
            <p className="text-sm text-stone-500">
              {qrError || "読み込み中..."}
            </p>
          )}
        </Card>

        <Card className="space-y-3">
          <h2 className="text-lg font-bold text-stone-900">
            SNS・メッセージ用の文章
          </h2>
          <p className="whitespace-pre-wrap text-sm leading-6 text-stone-600">
            {shareMessage}
          </p>
          <CopyButton text={shareMessage} label="文章をコピー" />
        </Card>
      </div>
    </AdminFrame>
  );
}
