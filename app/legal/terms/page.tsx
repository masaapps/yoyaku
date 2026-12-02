import Link from "next/link";

import Card from "@/components/ui/Card";

export const metadata = {
  title: "利用規約 | Yoyakus",
};

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-2xl space-y-4 px-4 py-8">
      <Card className="space-y-4">
        <h1 className="text-xl font-bold text-stone-900">利用規約</h1>
        <p className="text-xs text-stone-400">
          本ページは草案です。公開前に事業責任者および必要に応じ専門家による確認を受けてください。
        </p>

        <section className="space-y-2 text-sm leading-6 text-stone-700">
          <h2 className="font-bold text-stone-900">第1条(適用)</h2>
          <p>
            本規約は、[事業者名](以下「当社」といいます。)が提供する予約管理サービス「Yoyakus」(以下「本サービス」といいます。)の利用条件を定めるものです。本サービスを利用する店舗(以下「利用店舗」といいます。)およびその顧客(以下「利用者」といいます。)は、本規約に同意の上、本サービスを利用するものとします。
          </p>
        </section>

        <section className="space-y-2 text-sm leading-6 text-stone-700">
          <h2 className="font-bold text-stone-900">第2条(利用登録)</h2>
          <p>
            利用店舗は、当社所定の方法により利用申込みを行い、当社が承認した場合に本サービスの利用を開始できるものとします。当社は、申込内容に虚偽、誤記または記載漏れがあった場合、その他当社が不適当と判断した場合、利用登録を承認しないことがあります。
          </p>
        </section>

        <section className="space-y-2 text-sm leading-6 text-stone-700">
          <h2 className="font-bold text-stone-900">第3条(禁止事項)</h2>
          <p>利用店舗および利用者は、本サービスの利用にあたり、以下の行為をしてはならないものとします。</p>
          <ul className="list-disc space-y-1 pl-5">
            <li>法令または公序良俗に違反する行為</li>
            <li>当社、他の利用店舗、利用者または第三者の権利・利益を侵害する行為</li>
            <li>本サービスのネットワークまたはシステム等に過度な負荷をかける行為</li>
            <li>当社が提供するサービスの運営を妨害するおそれのある行為</li>
            <li>不正アクセスをし、またはこれを試みる行為</li>
            <li>その他、当社が不適切と判断する行為</li>
          </ul>
        </section>

        <section className="space-y-2 text-sm leading-6 text-stone-700">
          <h2 className="font-bold text-stone-900">第4条(本サービスの提供の停止等)</h2>
          <p>
            当社は、システムの保守点検、天災地変、通信回線またはシステムの障害、その他やむを得ない事由がある場合、利用店舗および利用者への事前の通知なく本サービスの全部または一部の提供を停止または中断することができるものとします。
          </p>
        </section>

        <section className="space-y-2 text-sm leading-6 text-stone-700">
          <h2 className="font-bold text-stone-900">第5条(予約・決済について)</h2>
          <p>
            本サービスを通じた予約の成立条件、予約金(デポジット)の要否、キャンセル・返金の条件は、各利用店舗が設定する内容に従うものとします。決済は第三者決済代行会社(Stripe, Inc.)を通じて行われ、当社は決済手段そのものを提供するものではありません。
          </p>
        </section>

        <section className="space-y-2 text-sm leading-6 text-stone-700">
          <h2 className="font-bold text-stone-900">第6条(保証の否認・免責事項)</h2>
          <p>
            当社は、本サービスに事実上または法律上の瑕疵(安全性、信頼性、正確性、完全性、有効性、特定の目的への適合性等に関する瑕疵を含みます。)がないことを明示的にも黙示的にも保証しません。当社は、本サービスに起因して利用店舗または利用者に生じたあらゆる損害について、当社の故意または重過失による場合を除き、一切の責任を負わないものとします。
          </p>
        </section>

        <section className="space-y-2 text-sm leading-6 text-stone-700">
          <h2 className="font-bold text-stone-900">第7条(利用規約の変更)</h2>
          <p>
            当社は、必要と判断した場合には、利用店舗および利用者に通知することなく本規約を変更できるものとします。変更後の規約は、本ページに掲載された時点から効力を生じるものとします。
          </p>
        </section>

        <section className="space-y-2 text-sm leading-6 text-stone-700">
          <h2 className="font-bold text-stone-900">第8条(準拠法・裁判管轄)</h2>
          <p>
            本規約の解釈にあたっては、日本法を準拠法とします。本サービスに関して紛争が生じた場合には、[管轄裁判所]を第一審の専属的合意管轄裁判所とします。
          </p>
        </section>

        <p className="text-xs text-stone-400">制定日: [年月日] / 最終改定日: [年月日]</p>

        <Link href="/" className="inline-block text-sm font-bold text-green-800">
          ← トップへ戻る
        </Link>
      </Card>
    </div>
  );
}
