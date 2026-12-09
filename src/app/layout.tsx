import type { Metadata } from "next";
import "./globals.css";

const APP_URL =
  process.env.NEXT_PUBLIC_APP_URL || "https://anshinyoyaku-web.onrender.com";

export const metadata: Metadata = {
  metadataBase: new URL(APP_URL),
  title: {
    default:
      "お店LINE公式アカウント丸ごと構築 × 安心予約｜個人飲食店・サロン・整骨院向け（最短48時間納品）",
    template: "%s｜安心予約 (AnshinYoyaku)",
  },
  description:
    "パソコン苦手でも丸投げOK！スマホで料金表の写真を送るだけで、LINE公式アカウント初期設定・6分割リッチメニュー・自動応答・初回クーポンから、訪日外国人向け4言語（英・韓・繁・簡）アレルギー誤訳防止＆お通し事前同意予約ページまで最短48時間で構築します。",
  keywords: [
    "LINE公式アカウント 構築 代行",
    "LINE リッチメニュー 制作 個人店",
    "個人飲食店 インバウンド 予約",
    "お通し 英語 案内 シート",
    "外国人 アレルギー 多言語 予約",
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
