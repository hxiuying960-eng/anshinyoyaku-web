import type { Metadata } from "next";
import "./globals.css";

const APP_URL =
  process.env.NEXT_PUBLIC_APP_URL || "https://anshinyoyaku-web.onrender.com";

export const metadata: Metadata = {
  metadataBase: new URL(APP_URL),
  title: {
    default:
      "お店・お宿のLINE構築 × 多言語案内サポート｜ゲストハウス・民宿・個人飲食店・整体院向け",
    template: "%s｜安心予約 (AnshinYoyaku)",
  },
  description:
    "パソコン苦手でも丸投げOK！スマホで料金表やルールの写真を送るだけで、LINE公式アカウント初期設定・6分割リッチメニュー・自動応答から、ゲストハウス・民宿・飲食店向けの4言語（英・韓・繁・簡）多言語案内シート＆予約ページまでオンラインで構築します。",
  keywords: [
    "LINE公式アカウント 構築 代行",
    "LINE リッチメニュー 制作 個人店",
    "個人飲食店 インバウンド 予約",
    "ゲストハウス 宿泊ルール 英語 シート",
    "民泊 多言語 ハウスルール",
    "飲食店 多言語 事前案内",
    "安心予約",
  ],
  openGraph: {
    type: "website",
    locale: "ja_JP",
    url: APP_URL,
    siteName: "安心予約 (AnshinYoyaku)",
    title: "お店LINE公式アカウント丸ごと構築 × 安心予約（9,800円〜）",
    description:
      "最短48時間納品。6分割リッチメニュー・自動返信・4言語インバウンド予約＆お通し・現金のみ案内まで一括構築。",
  },
  alternates: {
    canonical: APP_URL,
  },
  verification: {
    google: "MMIjOkoHYrqJn_KOE3edleK_JTZErtfhaXZZMlrAep0",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja">
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
