import Link from "next/link";

import Card from "@/components/ui/Card";

export const metadata = {
  title: "特定商取引法に基づく表記 | Yoyakus",
};

const rows: { label: string; value: string }[] = [
  { label: "販売事業者", value: "[事業者名を記入]" },
  { label: "運営統括責任者", value: "[代表者名を記入]" },
  { label: "所在地", value: "[住所を記入](請求があった場合に遅滞なく開示する方法も可)" },
  { label: "電話番号", value: "[電話番号を記入](請求があった場合に遅滞なく開示する方法も可)" },
  { label: "メールアドレス", value: "[連絡先メールアドレスを記入]" },
  {
    label: "販売価格",
    value:
      "各利用店舗が設定する施術料金・予約金による(各店舗の予約ページに表示)。Yoyakus利用料金は[料金プランのURLまたは内容を記入]のとおり。",
  },
  {
    label: "商品代金以外の必要料金",
    value: "決済手数料等が別途発生する場合があります(詳細は各利用店舗にご確認ください)。",
  },
  {
    label: "支払方法",
    value: "クレジットカード決済(Stripeを利用)その他、各店舗が定める方法",
  },
  { label: "支払時期", value: "予約確定時、または各店舗が定める時期" },
  {
    label: "役務の提供時期",
    value: "予約日時に、各利用店舗にて施術・サービスを提供",
  },
  {
    label: "キャンセル・返金について",
    value:
      "各利用店舗が設定するキャンセルポリシーに従います。デジタルコンテンツ(予約枠)の性質上、提供開始後の返金には応じられない場合があります。",
  },
  {
    label: "動作環境",
    value: "インターネットに接続されたスマートフォン・パソコンの標準的なブラウザ",
  },
];

export default function TokushohoPage() {
  return (
    <div className="mx-auto max-w-2xl space-y-4 px-4 py-8">
      <Card className="space-y-4">
        <h1 className="text-xl font-bold text-stone-900">
          特定商取引法に基づく表記
        </h1>
        <p className="text-xs text-stone-400">
          本ページは草案です。[ ]内は未確定の項目です。公開前に事業責任者および必要に応じ専門家による確認・記入を受けてください。
        </p>

        <dl className="divide-y divide-stone-100 text-sm">
          {rows.map((row) => (
            <div key={row.label} className="grid gap-1 py-3 sm:grid-cols-3">
              <dt className="font-bold text-stone-900">{row.label}</dt>
              <dd className="text-stone-700 sm:col-span-2">{row.value}</dd>
            </div>
          ))}
        </dl>

        <Link href="/" className="inline-block text-sm font-bold text-green-800">
          ← トップへ戻る
        </Link>
      </Card>
    </div>
  );
}
