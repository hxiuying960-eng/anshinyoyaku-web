"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AlertTriangle, BellRing, CheckCircle2, RotateCcw, Send, Sparkles } from "lucide-react";

type ScenarioId = "symptom_reschedule" | "sunday_price";

interface ChatMessage {
  sender: "guest" | "ai";
  time: string;
  text: string;
  highlight?: string;
}

interface OwnerAlert {
  level: "action_required" | "auto_resolved";
  badge: string;
  title: string;
  summary: string[];
}

const SCENARIOS: Record<
  ScenarioId,
  {
    buttonLabel: string;
    messages: ChatMessage[];
    ownerAlert: OwnerAlert;
  }
> = {
  symptom_reschedule: {
    buttonLabel: "「予約変更＋しびれの相談」を試す",
    messages: [
      {
        sender: "guest",
        time: "22:15",
        text: "夜分にすみません。明日の14時の予約を16時に変更できますか？あと、昨日から少し足にしびれがあるのですが施術を受けても大丈夫でしょうか？",
      },
      {
        sender: "ai",
        time: "22:15",
        highlight: "医療・症状の判断はAIが勝手に答えず、安全に院長へ引き継ぎ",
        text: `夜分のご連絡ありがとうございます。〇〇整体院でございます。

① ご予約時間の変更（明日 14:00 → 16:00ご希望）について、ご希望内容をお預かりいたしました。

② お足のしびれについて：
お体の安全に関わる症状の判断につきましては、AIでの自動回答を控えさせていただいております。明朝、院長が内容を確認のうえ、午前9時までにお返事いたしますので今しばらくお待ちくださいませ。`,
      },
    ],
    ownerAlert: {
      level: "action_required",
      badge: "【要確認】症状相談あり・夜間AI一次受付済み",
      title: "院長スマホに届く構造化サマリー（見落としゼロ）",
      summary: [
        "種別：予約変更希望 ＋ 症状相談（足のしびれ）",
        "希望日時：明日 14:00 → 16:00 へ変更希望",
        "AI対応：症状への断定回答をブロックし、明朝9時までの院長返信を案内済み",
      ],
    },
  },
  sunday_price: {
    buttonLabel: "「日曜日の料金・駐車場を聞く」を試す",
    messages: [
      {
        sender: "guest",
        time: "22:40",
        text: "日曜日もやっていますか？初回の料金と、近くに駐車場があるか教えてほしいです。",
      },
      {
        sender: "ai",
        time: "22:40",
        highlight: "よくある質問はAIが正しい敬語で即答（店主の夜間対応ゼロ）",
        text: `お問い合わせありがとうございます。〇〇整体院でございます。

■ 日曜日の営業について
日曜日も 10:00〜18:00（最終受付17:00）にて営業しております。

■ 初回料金
初回カウンセリング＋施術：5,500円（税込）
※LINEご登録特典で【500円OFF】がご利用いただけます。

■ 駐車場のご案内
院のすぐ横に専用駐車場が2台分ございます（満車時は徒歩1分のコインパーキングをご利用ください）。`,
      },
    ],
    ownerAlert: {
      level: "auto_resolved",
      badge: "【自動完結】院長への通知・返信作業なし",
      title: "店主は寝ているだけで自動解決",
      summary: [
        "種別：営業時間・料金・駐車場の問い合わせ",
        "AI対応：事前登録した正確な店舗データをもとに敬語で即答・初回クーポン案内済み",
        "院長作業：不要（完全放置で予約率アップ）",
      ],
    },
  },
};

export default function LineSimulatorClient() {
  const [activeScenario, setActiveScenario] = useState<ScenarioId | null>(null);

  const current = activeScenario ? SCENARIOS[activeScenario] : null;

  return (
    <div className="min-h-screen bg-[#F7F5F0] text-[#22201E] pb-14">
      {/* Top Info Bar */}
      <header className="bg-white border-b border-[#E2DDD3] sticky top-0 z-20">
        <div className="max-w-xl mx-auto px-4 py-3 flex items-center justify-between gap-2">
          <div>
            <div className="text-xs font-bold text-[#9B2C2C]">
              動画なし・登録不要｜10秒で体験
            </div>
            <h1 className="text-sm font-bold">
              整体院・サロン向け LINE夜間自動応答シミュレーター
            </h1>
          </div>
          <Link
            href="/"
            className="text-xs px-3 py-1.5 rounded-lg border border-[#22201E] font-bold hover:bg-[#FAF8F5] transition shrink-0"
          >
            料金・申込へ
          </Link>
        </div>
      </header>

      <main className="max-w-xl mx-auto px-4 pt-5 space-y-5">
        {/* Phone Frame */}
        <div className="bg-[#849EBF] rounded-2xl border-2 border-[#22201E] overflow-hidden shadow-md">
          {/* LINE Chat Header */}
          <div className="bg-[#242D3C] text-white px-4 py-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-full bg-[#2F6B48] flex items-center justify-center text-xs font-bold">
                整
              </div>
              <div>
                <div className="text-xs font-bold">〇〇整体院・サロン 公式LINE</div>
                <div className="text-[10px] text-[#B8C4D4]">夜間AI自動応答デモ（音は鳴りません）</div>
              </div>
            </div>
            {activeScenario && (
              <button
                type="button"
                onClick={() => setActiveScenario(null)}
                className="inline-flex items-center gap-1 text-[11px] px-2 py-1 rounded bg-white/10 hover:bg-white/20 transition"
              >
                <RotateCcw className="w-3 h-3" />
                <span>リセット</span>
              </button>
            )}
          </div>

          {/* Chat Area */}
          <div className="p-4 space-y-4 min-h-[280px]">
            {!current ? (
              <div className="bg-white/95 rounded-xl p-4 text-center space-y-2 my-6">
                <Sparkles className="w-6 h-6 text-[#9B2C2C] mx-auto" />
                <div className="text-xs font-bold">
                  下のボタンをどちらか1つタップしてください
                </div>
                <p className="text-[11px] text-[#6E685F] leading-relaxed">
                  22:15にお客様からLINEが来た時、AIがどうやって「敬語で一次対応」し、「院長にどう通知が届くか」をその場で体験できます。
                </p>
              </div>
            ) : (
              current.messages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`flex flex-col ${
                    msg.sender === "guest" ? "items-end" : "items-start"
                  }`}
                >
                  {msg.highlight && (
                    <div className="mb-1 inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[#9B2C2C] text-white text-[10px] font-bold">
                      <span>★ {msg.highlight}</span>
                    </div>
                  )}
                  <div
                    className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed whitespace-pre-wrap shadow-sm ${
                      msg.sender === "guest"
                        ? "bg-[#8DE055] text-[#111]"
                        : "bg-white text-[#22201E]"
                    }`}
                  >
                    {msg.text}
                  </div>
                  <span className="text-[10px] text-white/90 mt-1 px-1">{msg.time}</span>
                </div>
              ))
            )}
          </div>

          {/* Preset Action Buttons */}
          <div className="bg-white border-t border-[#D8D2C7] p-3 space-y-2">
            <div className="text-[11px] font-bold text-[#6E685F] text-center">
              ▼ お客様役としてタップして試す ▼
            </div>
            <div className="grid grid-cols-1 gap-2">
              <button
                type="button"
                onClick={() => setActiveScenario("symptom_reschedule")}
                className={`w-full py-2.5 px-3 rounded-xl text-xs font-bold border flex items-center justify-between transition ${
                  activeScenario === "symptom_reschedule"
                    ? "bg-[#9B2C2C] text-white border-[#9B2C2C]"
                    : "bg-[#FAF8F5] text-[#22201E] border-[#22201E] hover:bg-[#F3EFE6]"
                }`}
              >
                <span>{SCENARIOS.symptom_reschedule.buttonLabel}</span>
                <Send className="w-3.5 h-3.5 shrink-0" />
              </button>
              <button
                type="button"
                onClick={() => setActiveScenario("sunday_price")}
                className={`w-full py-2.5 px-3 rounded-xl text-xs font-bold border flex items-center justify-between transition ${
                  activeScenario === "sunday_price"
                    ? "bg-[#2F6B48] text-white border-[#2F6B48]"
                    : "bg-[#FAF8F5] text-[#22201E] border-[#D8D2C7] hover:border-[#22201E]"
                }`}
              >
                <span>{SCENARIOS.sunday_price.buttonLabel}</span>
                <Send className="w-3.5 h-3.5 shrink-0" />
              </button>
            </div>
          </div>
        </div>

        {/* Owner Notification Popup */}
        {current && (
          <div
            className={`rounded-2xl border-2 p-4 shadow-sm space-y-2.5 ${
              current.ownerAlert.level === "action_required"
                ? "bg-[#FDF2F2] border-[#9B2C2C]"
                : "bg-[#F3FAF6] border-[#2F6B48]"
            }`}
          >
            <div className="flex items-center gap-2">
              {current.ownerAlert.level === "action_required" ? (
                <AlertTriangle className="w-4 h-4 text-[#9B2C2C] shrink-0" />
              ) : (
                <CheckCircle2 className="w-4 h-4 text-[#2F6B48] shrink-0" />
              )}
              <span
                className={`text-xs font-bold ${
                  current.ownerAlert.level === "action_required"
                    ? "text-[#9B2C2C]"
                    : "text-[#2F6B48]"
                }`}
              >
                {current.ownerAlert.badge}
              </span>
            </div>

            <div className="text-xs font-bold text-[#22201E] flex items-center gap-1.5">
              <BellRing className="w-3.5 h-3.5" />
              <span>{current.ownerAlert.title}</span>
            </div>

            <ul className="space-y-1 text-xs text-[#22201E] bg-white rounded-lg p-3 border border-[#E2DDD3]">
              {current.ownerAlert.summary.map((line, i) => (
                <li key={i}>• {line}</li>
              ))}
            </ul>
          </div>
        )}

        {/* Bottom CTA */}
        <div className="bg-white border border-[#E2DDD3] rounded-2xl p-5 text-center space-y-3">
          <div className="text-sm font-bold">
            このLINE初期構築＋自動応答を、貴院・貴店専用でお作りします
          </div>
          <p className="text-xs text-[#6E685F]">
            先着5店舗様限定：モニター価格 <strong>9,800円〜</strong>（自動応答・ポイントカード込み 19,800円）
          </p>
          <Link
            href="/#order-form"
            className="inline-block w-full py-3 rounded-xl bg-[#9B2C2C] hover:bg-[#7F2222] text-white text-xs font-bold shadow transition"
          >
            スマホ3分・モニター申込／無料相談へ進む
          </Link>
        </div>
      </main>
    </div>
  );
}
