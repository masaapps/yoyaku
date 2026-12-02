import Link from "next/link";

import Card from "@/components/ui/Card";

export const metadata = {
  title: "プライバシーポリシー | Yoyakus",
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-2xl space-y-4 px-4 py-8">
      <Card className="space-y-4">
        <h1 className="text-xl font-bold text-stone-900">プライバシーポリシー</h1>
        <p className="text-xs text-stone-400">
          本ページは草案です。公開前に事業責任者および必要に応じ専門家による確認を受けてください。
        </p>

        <section className="space-y-2 text-sm leading-6 text-stone-700">
          <h2 className="font-bold text-stone-900">1. 取得する情報</h2>
          <p>
            [事業者名](以下「当社」といいます。)は、予約管理サービス「Yoyakus」(以下「本サービス」といいます。)の提供にあたり、以下の情報を取得します。
          </p>
          <ul className="list-disc space-y-1 pl-5">
            <li>利用店舗の情報(店舗名、担当者名、連絡先、営業情報等)</li>
            <li>利用者(顧客)の情報(氏名、電話番号、メールアドレス、予約内容等)</li>
            <li>決済に関する情報(決済代行会社を通じて処理され、当社はカード番号そのものを保持しません)</li>
            <li>アクセスログ、IPアドレス等の技術情報</li>
          </ul>
        </section>

        <section className="space-y-2 text-sm leading-6 text-stone-700">
          <h2 className="font-bold text-stone-900">2. 利用目的</h2>
          <ul className="list-disc space-y-1 pl-5">
            <li>本サービスの提供、維持、保護および改善のため</li>
            <li>予約の管理、確認および通知のため</li>
            <li>利用店舗・利用者からの問い合わせ対応のため</li>
            <li>不正利用の防止およびセキュリティ確保のため</li>
            <li>利用規約等に違反する行為への対応のため</li>
          </ul>
        </section>

        <section className="space-y-2 text-sm leading-6 text-stone-700">
          <h2 className="font-bold text-stone-900">3. 第三者提供・業務委託</h2>
          <p>
            当社は、法令に基づく場合を除き、本人の同意なく個人情報を第三者に提供しません。ただし、決済処理のためStripe, Inc.に、メール配信のためメール配信事業者に、データベース・サーバーの運用のためVercel Inc.およびNeon, Inc.にそれぞれ必要な範囲で情報を取り扱わせることがあります。
          </p>
        </section>

        <section className="space-y-2 text-sm leading-6 text-stone-700">
          <h2 className="font-bold text-stone-900">4. 安全管理措置</h2>
          <p>
            当社は、取得した個人情報の漏えい、滅失または毀損の防止その他の安全管理のために、必要かつ適切な措置を講じます。
          </p>
        </section>

        <section className="space-y-2 text-sm leading-6 text-stone-700">
          <h2 className="font-bold text-stone-900">5. 開示・訂正・削除等の請求</h2>
          <p>
            利用店舗および利用者は、当社が保有する自己の個人情報について、法令に定める範囲内で開示、訂正、利用停止または削除を請求できます。請求を希望される場合は、下記の問い合わせ窓口までご連絡ください。
          </p>
        </section>

        <section className="space-y-2 text-sm leading-6 text-stone-700">
          <h2 className="font-bold text-stone-900">6. Cookie等の利用</h2>
          <p>
            本サービスは、利便性向上のためCookie等を利用する場合があります。
          </p>
        </section>

        <section className="space-y-2 text-sm leading-6 text-stone-700">
          <h2 className="font-bold text-stone-900">7. お問い合わせ窓口</h2>
          <p>[事業者名] [連絡先メールアドレス]</p>
        </section>

        <section className="space-y-2 text-sm leading-6 text-stone-700">
          <h2 className="font-bold text-stone-900">8. 改定</h2>
          <p>当社は、本ポリシーの内容を適宜見直し、改定することがあります。</p>
        </section>

        <p className="text-xs text-stone-400">制定日: [年月日] / 最終改定日: [年月日]</p>

        <Link href="/" className="inline-block text-sm font-bold text-green-800">
          ← トップへ戻る
        </Link>
      </Card>
    </div>
  );
}
