import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "安心予約 (AnshinYoyaku) — 多言語インバウンド事前審査予約",
  description: "誤訳ゼロの固定辞書・飲食制限自動お断り・LINEワンタップ承認対応の予約システム",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja">
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
