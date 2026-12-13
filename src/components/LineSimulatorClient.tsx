"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  BellRing,
  Building2,
  CheckCircle2,
  RotateCcw,
  Send,
  Sparkles,
  Stethoscope,
} from "lucide-react";

type IndustryMode = "minpaku" | "seitai";
type ScenarioKey = "action_required" | "auto_resolved";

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

interface ScenarioData {
  buttonLabel: string;
  messages: ChatMessage[];
  ownerAlert: OwnerAlert;
}

const INDUSTRY_DATA: Record<
  IndustryMode,
  {
    tabLabel: string;
    accountName: string;
    avatarChar: string;
    avatarBg: string;
    introText: string;
    scenarios: Record<ScenarioKey, ScenarioData>;
  }
> = {
  minpaku: {
    tabLabel: "宿泊・ゲストハウス向け",
    accountName: "〇〇ゲストハウス・お宿 公式LINE",
    avatarChar: "宿",
    avatarBg: "#9B2C2C",
    introText:
      "22:15に宿泊ゲストからLINEが来た時、AIがどうやって「チェックイン・Wi-Fi案内を自動返信」し、「緊急対応だけオーナーへ通知するか」を体験できます。",
    scenarios: {
      action_required: {
        buttonLabel: "「深夜到着＋鍵が開かない/人数変更」を試す",
        messages: [
          {
            sender: "guest",
            time: "22:15",
            text: "夜分にすみません！飛行機が遅れて今から向かうのですが、入口の暗証番号をもう一度教えてください。あと急遽もう1名増えることになりそうです…",
          },
          {
            sender: "ai",
            time: "22:15",
            highlight: "チェックイン案内は即答し、人数変更・追加料金はオーナーへ安全に引き継ぎ",
            text: `夜分のご連絡ありがとうございます。〇〇ゲストハウスでございます。

① 入口の暗証番号・セルフチェックイン手順は以下の通りです：
・玄関キーパッドにて「#1234*」をご入力ください（チェックインガイド画像もあわせてご確認ください）。

② ご宿泊人数の変更（＋1名様追加）について：
人数変更および追加料金のご案内につきましては、トラブル防止のためオーナーが確認のうえ直接お返事いたします。只今通知いたしましたので、少々お待ちくださいませ。`,
          },
        ],
        ownerAlert: {
          level: "action_required",
          badge: "【要確認】人数変更の相談あり・基本案内はAI回答済み",
          title: "オーナーのスマホに届く構造化サマリー",
          summary: [
            "種別：深夜チェックイン案内（AI完結）＋ 宿泊人数追加相談（要対応）",
            "要望内容：到着遅延により今夜1名追加希望",
            "AI対応：暗証番号は自動案内済み。料金に関わる人数変更のみオーナーへ通知",
          ],
        },
      },
      auto_resolved: {
        buttonLabel: "「Wi-Fi・荷物預かり・周辺居酒屋を聞く」を試す",
        messages: [
          {
            sender: "guest",
            time: "22:40",
            text: "明日のチェックアウト後に荷物を預けられますか？あとWi-Fiパスワードと、近くでおすすめの居酒屋も教えてほしいです。",
          },
          {
            sender: "ai",
            time: "22:40",
            highlight: "よくある質問はAIが即答（オーナーの夜間対応ゼロ）",
            text: `お問い合わせありがとうございます。〇〇ゲストハウスでございます。

■ チェックアウト後の荷物預かり
10:00〜17:00まで、1階フロント横の荷物スペースにて無料でお預かり可能です。

■ 館内Wi-Fi
ネットワーク名：Guest_WiFi ／ パスワード：yado2026

■ 周辺のおすすめ飲食店
徒歩3分圏内に老舗の焼鳥・居酒屋がございます（お通しや現金のみルールをまとめた4言語案内シートもフロントにございますのでご活用ください）。`,
          },
        ],
        ownerAlert: {
          level: "auto_resolved",
          badge: "【自動完結】オーナーへの通知・返信作業なし",
          title: "オーナーは寝ているだけで自動解決",
          summary: [
            "種別：荷物預かり・Wi-Fi・周辺飲食店の問い合わせ",
            "AI対応：事前登録した正確な施設ルールをもとに自動返信完了",
            "オーナー作業：不要（夜間対応の負担ゼロ）",
          ],
        },
      },
    },
  },
  seitai: {
    tabLabel: "整体院・サロン向け",
    accountName: "〇〇整体院・サロン 公式LINE",
    avatarChar: "整",
    avatarBg: "#2F6B48",
    introText:
      "22:15にお客様からLINEが来た時、AIがどうやって「敬語で一次対応」し、「症状相談だけ院長へ引き継ぐか」を体験できます。",
    scenarios: {
      action_required: {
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
      auto_resolved: {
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
    },
  },
};

export default function LineSimulatorClient() {
  const [industry, setIndustry] = useState<IndustryMode>("minpaku");
  const [activeScenario, setActiveScenario] = useState<ScenarioKey | null>(null);

  const modeData = INDUSTRY_DATA[industry];
  const current = activeScenario ? modeData.scenarios[activeScenario] : null;

  function switchIndustry(next: IndustryMode) {
    setIndustry(next);
    setActiveScenario(null);
  }

  return (
    <div className="min-h-screen bg-[#F7F5F0] text-[#22201E] pb-14">
      <header className="bg-white border-b border-[#E2DDD3] sticky top-0 z-20">
        <div className="max-w-xl mx-auto px-4 py-3 flex items-center justify-between gap-2">
          <div>
            <div className="text-xs font-bold text-[#9B2C2C]">
              動画なし・登録不要｜10秒で体験
            </div>
            <h1 className="text-sm font-bold">
              LINE夜間自動応答シミュレーター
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

      <main className="max-w-xl mx-auto px-4 pt-4 space-y-4">
        {/* Industry Mode Switcher */}
        <div className="grid grid-cols-2 gap-2 bg-white p-1.5 rounded-xl border border-[#E2DDD3]">
          <button
            type="button"
            onClick={() => switchIndustry("minpaku")}
            className={`py-2 px-3 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 transition ${
              industry === "minpaku"
                ? "bg-[#9B2C2C] text-white"
                : "text-[#22201E] hover:bg-[#F7F5F0]"
            }`}
          >
            <Building2 className="w-3.5 h-3.5" />
            <span>{INDUSTRY_DATA.minpaku.tabLabel}</span>
          </button>
          <button
            type="button"
            onClick={() => switchIndustry("seitai")}
            className={`py-2 px-3 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 transition ${
              industry === "seitai"
                ? "bg-[#2F6B48] text-white"
                : "text-[#22201E] hover:bg-[#F7F5F0]"
            }`}
          >
            <Stethoscope className="w-3.5 h-3.5" />
            <span>{INDUSTRY_DATA.seitai.tabLabel}</span>
          </button>
        </div>

        {/* Phone Frame */}
        <div className="bg-[#849EBF] rounded-2xl border-2 border-[#22201E] overflow-hidden shadow-md">
          <div className="bg-[#242D3C] text-white px-4 py-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div
                className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold"
                style={{ backgroundColor: modeData.avatarBg }}
              >
                {modeData.avatarChar}
              </div>
              <div>
                <div className="text-xs font-bold">{modeData.accountName}</div>
                <div className="text-[10px] text-[#B8C4D4]">
                  夜間AI自動応答デモ（音は鳴りません）
                </div>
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

          <div className="p-4 space-y-4 min-h-[280px]">
            {!current ? (
              <div className="bg-white/95 rounded-xl p-4 text-center space-y-2 my-6">
                <Sparkles className="w-6 h-6 text-[#9B2C2C] mx-auto" />
                <div className="text-xs font-bold">
                  下のボタンをどちらか1つタップしてください
                </div>
                <p className="text-[11px] text-[#6E685F] leading-relaxed">
                  {modeData.introText}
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

          <div className="bg-white border-t border-[#D8D2C7] p-3 space-y-2">
            <div className="text-[11px] font-bold text-[#6E685F] text-center">
              ▼ お客様役としてタップして試す ▼
            </div>
            <div className="grid grid-cols-1 gap-2">
              <button
                type="button"
                onClick={() => setActiveScenario("action_required")}
                className={`w-full py-2.5 px-3 rounded-xl text-xs font-bold border flex items-center justify-between transition ${
                  activeScenario === "action_required"
                    ? "bg-[#9B2C2C] text-white border-[#9B2C2C]"
                    : "bg-[#FAF8F5] text-[#22201E] border-[#22201E] hover:bg-[#F3EFE6]"
                }`}
              >
                <span>{modeData.scenarios.action_required.buttonLabel}</span>
                <Send className="w-3.5 h-3.5 shrink-0" />
              </button>
              <button
                type="button"
                onClick={() => setActiveScenario("auto_resolved")}
                className={`w-full py-2.5 px-3 rounded-xl text-xs font-bold border flex items-center justify-between transition ${
                  activeScenario === "auto_resolved"
                    ? "bg-[#2F6B48] text-white border-[#2F6B48]"
                    : "bg-[#FAF8F5] text-[#22201E] border-[#D8D2C7] hover:border-[#22201E]"
                }`}
              >
                <span>{modeData.scenarios.auto_resolved.buttonLabel}</span>
                <Send className="w-3.5 h-3.5 shrink-0" />
              </button>
            </div>
          </div>
        </div>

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

        <div className="bg-white border border-[#E2DDD3] rounded-2xl p-5 text-center space-y-3">
          <div className="text-sm font-bold">
            このLINE初期構築＋自動応答を、貴施設・貴院専用でお作りします
          </div>
          <p className="text-xs text-[#6E685F]">
            モニター特別価格：初期構築 <strong>9,800円〜（税込）</strong>（自動応答・ポイントカード込み 19,800円税込）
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
