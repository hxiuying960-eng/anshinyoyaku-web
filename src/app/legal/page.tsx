import Link from "next/link";

export default function LegalPage() {
  return (
    <div className="min-h-screen bg-[#F7F5F0] text-[#22201E] py-12 px-4">
      <div className="max-w-3xl mx-auto bg-white border border-[#E2DDD3] rounded-xl p-6 sm:p-10 space-y-8 text-xs sm:text-sm leading-relaxed">
        <div>
          <Link href="/" className="text-xs text-[#9B2C2C] font-bold hover:underline">
            ← トップページへ戻る
          </Link>
          <h1 className="text-xl font-bold mt-3">特定商取引法に基づく表記・プライバシーポリシー</h1>
          <p className="text-xs text-[#6E685F] mt-1">
            ※本番決済（Stripe等）審査時には、下記カッコ内の運営者情報をご自身の情報に書き換えて公開してください。
          </p>
        </div>

        <section className="space-y-3">
          <h2 className="text-base font-bold border-b border-[#E2DDD3] pb-1.5">
            特定商取引法に基づく表記
          </h2>
          <table className="w-full border-collapse text-xs">
            <tbody className="divide-y divide-[#E2DDD3]">
              <tr>
                <th className="py-2.5 pr-4 text-left text-[#6E685F] w-1/3">販売事業者名</th>
                <td className="py-2.5">安心予約（AnshinYoyaku）LINE構築サポート事務局</td>
              </tr>
              <tr>
                <th className="py-2.5 pr-4 text-left text-[#6E685F]">運営責任者・所在地</th>
                <td className="py-2.5">請求があった場合、遅滞なく開示いたします。</td>
              </tr>
              <tr>
                <th className="py-2.5 pr-4 text-left text-[#6E685F]">お問い合わせ先</th>
                <td className="py-2.5">フォームまたはサポートメールよりお問い合わせください（原則24時間以内に返信）。</td>
              </tr>
              <tr>
                <th className="py-2.5 pr-4 text-left text-[#6E685F]">販売価格</th>
                <td className="py-2.5">
                  各プランページに表示された税込価格（ライト 9,800円〜／スタンダード 19,800円〜／インバウンド対応 29,800円〜）。
                </td>
              </tr>
              <tr>
                <th className="py-2.5 pr-4 text-left text-[#6E685F]">お支払い方法・時期</th>
                <td className="py-2.5">クレジットカード決済（Stripe）または銀行振込。お申し込み確認後のお支払いとなります。</td>
              </tr>
              <tr>
                <th className="py-2.5 pr-4 text-left text-[#6E685F]">役務の提供時期</th>
                <td className="py-2.5">ヒアリング素材（メニュー写真等）受領後、原則48時間〜5営業日以内に初期構築およびデータを納品いたします。</td>
              </tr>
              <tr>
                <th className="py-2.5 pr-4 text-left text-[#6E685F]">キャンセル・返金について</th>
                <td className="py-2.5">制作着手前のキャンセルは全額返金いたします。デジタル制作物の性質上、制作着手後・納品完了後の返金はお受けいたしかねます（納品後7日以内の軽微な文言修正は無料で対応いたします）。</td>
              </tr>
            </tbody>
          </table>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold border-b border-[#E2DDD3] pb-1.5">
            プライバシーポリシー
          </h2>
          <p className="text-xs text-[#6E685F]">
            当サービスは、お申し込みおよび予約受付時に取得した店舗様・来店客の個人情報（氏名、メールアドレス、アレルギー申告内容等）を、予約管理・LINE通知送信・構築業務遂行の目的のみに利用し、法令に基づく場合を除き第三者へ提供いたしません。
          </p>
        </section>
      </div>
    </div>
  );
}
