"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  FileText,
  Globe,
  MessageCircle,
  ShieldCheck,
  Smartphone,
  Sparkles,
} from "lucide-react";

type PlanCode = "light_9800" | "standard_19800" | "inbound_29800" | "free_consult";

const DEFAULT_BUTTON_OPTIONS = [
  "ご予約",
  "メニュー・料金",
  "アクセス・地図",
  "初回クーポン",
  "ショップカード(ポイント)",
  "よくある質問",
  "Instagram",
  "外国人向け4言語予約",
];

export default function LandingPageJp() {
  const [selectedPlan, setSelectedPlan] = useState<PlanCode>("standard_19800");
  const [shopName, setShopName] = useState("");
  const [industry, setIndustry] = useState("個人飲食店（居酒屋・焼鳥・和食・カフェ等）");
  const [contactEmail, setContactEmail] = useState("");
  const [snsOrLine, setSnsOrLine] = useState("");
  const [hoursAndMap, setHoursAndMap] = useState("");
  const [menuButtons, setMenuButtons] = useState<string[]>([
    "ご予約",
    "メニュー・料金",
    "アクセス・地図",
    "初回クーポン",
    "よくある質問",
    "Instagram",
  ]);
  const [themePreference, setThemePreference] = useState("和風・落ち着いた雰囲気（和紙×臙脂系）");
  const [notes, setNotes] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [submittedResult, setSubmittedResult] = useState<{
    done: boolean;
    checkoutUrl: string | null;
  } | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  function choosePlanAndScroll(plan: PlanCode) {
    setSelectedPlan(plan);
    if (plan === "inbound_29800" && !menuButtons.includes("外国人向け4言語予約")) {
      setMenuButtons((prev) => [...prev.slice(0, 5), "外国人向け4言語予約"]);
    }
    const el = document.getElementById("order-form");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  }

  function toggleMenuBtn(label: string) {
    setMenuButtons((prev) =>
      prev.includes(label) ? prev.filter((x) => x !== label) : [...prev, label]
    );
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          planCode: selectedPlan,
          shopName,
          industry,
          contactEmail,
          snsOrLine,
          hoursAndMap,
          menuButtons,
          themePreference,
          notes,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || "送信に失敗しました。時間をおいて再度お試しください。");
        return;
      }
      setSubmittedResult({ done: true, checkoutUrl: data.checkoutUrl || null });
    } catch {
      setErrorMsg("通信エラーが発生しました。");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#F7F5F0] text-[#22201E]">
      {/* Sticky Header */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-[#E2DDD3]">
        <div className="max-w-6xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 bg-[#9B2C2C] text-white rounded flex items-center justify-center font-bold text-sm">
              安
            </div>
            <div>
              <div className="text-sm font-bold tracking-wide">
                お店LINE丸ごと構築 × 安心予約
              </div>
              <div className="text-[11px] text-[#6E685F]">
                個人飲食店・サロン・整骨院・教室向け｜最短48時間スピード納品
              </div>
            </div>
          </div>

          <nav className="flex items-center gap-2 sm:gap-3 text-xs font-medium">
            <a href="#pricing" className="px-2.5 py-1.5 hover:text-[#9B2C2C] transition">
              料金プラン
            </a>
            <Link
              href="/demo"
              className="px-2.5 py-1.5 rounded border border-[#D8D2C7] bg-[#FAF8F5] hover:bg-white transition"
            >
              4言語予約デモ
            </Link>
            <Link
              href="/card"
              className="hidden sm:inline-block px-2.5 py-1.5 rounded border border-[#D8D2C7] bg-[#FAF8F5] hover:bg-white transition"
            >
              無料4言語シート作成
            </Link>
            <button
              type="button"
              onClick={() => choosePlanAndScroll("standard_19800")}
              className="px-3.5 py-1.5 rounded-lg bg-[#9B2C2C] text-white font-bold hover:bg-[#7F2222] transition"
            >
              モニター申込（9,800円〜）
            </button>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-6xl mx-auto px-4 pt-10 pb-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 space-y-5">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FDF2F2] border border-[#E5C6C6] text-[#9B2C2C] text-xs font-bold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>モニター特別価格（9,800円〜税込）オンラインにて全国対応</span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-bold leading-snug tracking-tight text-[#22201E]">
            パソコン苦手・丸投げOK！
            <br />
            最短48時間で<span className="text-[#9B2C2C]">「予約とリピーターが増えるLINE公式アカウント」</span>を丸ごと初期構築します。
          </h1>

          <p className="text-sm sm:text-base text-[#5C564E] leading-relaxed">
            ご準備いただくのは<strong>料金表やメニューのスマホ写真だけ</strong>。
            <br />
            6分割リッチメニュー制作・丁寧な自動応答・初回クーポン設定から、飲食店様に大好評の
            <strong>「4言語（英・韓・繁・簡）多言語事前案内＆お通し事前同意予約ページ（安心予約）」</strong>
            まで一括でお任せいただけます。
          </p>

          <div className="flex flex-wrap gap-3 pt-1">
            <button
              type="button"
              onClick={() => choosePlanAndScroll("standard_19800")}
              className="px-6 py-3.5 rounded-xl bg-[#9B2C2C] hover:bg-[#7F2222] text-white text-sm font-bold shadow transition"
            >
              スマホ3分・モニター価格で申し込む
            </button>
            <Link
              href="/card"
              className="inline-flex items-center gap-1.5 px-5 py-3.5 rounded-xl bg-white border border-[#22201E] text-[#22201E] text-sm font-bold hover:bg-[#FAF8F5] transition"
            >
              <FileText className="w-4 h-4 text-[#9B2C2C]" />
              <span>【無料特典】4言語テーブル案内PDFを作る</span>
            </Link>
          </div>

          <div className="grid grid-cols-3 gap-3 pt-3 text-xs">
            <div className="bg-white border border-[#E2DDD3] rounded-lg p-3">
              <div className="font-bold text-[#22201E] flex items-center gap-1">
                <Smartphone className="w-3.5 h-3.5 text-[#9B2C2C]" /> スマホ写真だけでOK
              </div>
              <div className="text-[11px] text-[#6E685F] mt-0.5">面倒な原稿作成は不要</div>
            </div>
            <div className="bg-white border border-[#E2DDD3] rounded-lg p-3">
              <div className="font-bold text-[#22201E] flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-[#9B2C2C]" /> 最短48時間で納品
              </div>
              <div className="text-[11px] text-[#6E685F] mt-0.5">届いたその日から稼働</div>
            </div>
            <div className="bg-white border border-[#E2DDD3] rounded-lg p-3">
              <div className="font-bold text-[#22201E] flex items-center gap-1">
                <Globe className="w-3.5 h-3.5 text-[#9B2C2C]" /> 外国人予約にも対応
              </div>
              <div className="text-[11px] text-[#6E685F] mt-0.5">送客手数料ずっと0円</div>
            </div>
          </div>
        </div>

        {/* Visual Mockup Card */}
        <div className="lg:col-span-5">
          <div className="bg-white border-2 border-[#22201E] rounded-2xl p-5 shadow-md space-y-4">
            <div className="flex items-center justify-between border-b border-[#E2DDD3] pb-2.5">
              <span className="text-xs font-bold text-[#22201E]">
                納品イメージ（6分割リッチメニュー＋自動応答）
              </span>
              <span className="text-[10px] px-2 py-0.5 rounded bg-[#2F6B48] text-white font-bold">
                全業種対応
              </span>
            </div>

            {/* Simulated LINE Chat + 6-grid Rich Menu */}
            <div className="bg-[#849EBF] rounded-xl p-3 space-y-2.5 text-xs">
              <div className="bg-white rounded-lg p-2.5 shadow-sm text-[11px] leading-relaxed">
                友だち追加ありがとうございます！🎁
                <br />
                <strong>【初回特典：乾杯ドリンク1杯／施術500円OFF】</strong>クーポンをお届けしました。下のメニューから24時間ご予約いただけます。
              </div>

              <div className="bg-[#F3EFE6] rounded-lg overflow-hidden border border-[#D6CEC0]">
                <div className="bg-[#9B2C2C] text-white text-[10px] font-bold px-2.5 py-1 flex justify-between">
                  <span>公式メニュー</span>
                  <span>友だち追加特典あり</span>
                </div>
                <div className="grid grid-cols-3 gap-1.5 p-1.5 text-center">
                  {[
                    { icon: "席", t: "ご予約", s: "24時間受付" },
                    { icon: "品", t: "メニュー・料金", s: "コース一覧" },
                    { icon: "道", t: "アクセス", s: "地図・営業時間" },
                    { icon: "得", t: "限定クーポン", s: "初回特典" },
                    { icon: "印", t: "ポイントカード", s: "来店特典" },
                    { icon: "語", t: "Foreign Guests", s: "英・韓・中予約" },
                  ].map((b, i) => (
                    <div
                      key={i}
                      className="bg-white border border-[#D6CEC0] rounded p-2 flex flex-col items-center"
                    >
                      <span className="w-6 h-6 rounded-full bg-[#F3EFE6] border border-[#9B2C2C] text-[#9B2C2C] font-bold text-xs flex items-center justify-center mb-1">
                        {b.icon}
                      </span>
                      <span className="font-bold text-[10.5px] leading-tight">{b.t}</span>
                      <span className="text-[9px] text-[#6E685F]">{b.s}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between text-xs pt-1">
              <Link
                href="/demo"
                className="text-[#9B2C2C] font-bold hover:underline inline-flex items-center gap-1"
              >
                <span>外国人向け4言語予約デモを触ってみる</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </Link>
              <span className="text-[11px] text-[#6E685F]">美容室・整骨院デザインも完備</span>
            </div>
          </div>
        </div>
      </section>

      {/* 3-Tier Combined Pricing Section */}
      <section id="pricing" className="bg-white border-y border-[#E2DDD3] py-14 px-4">
        <div className="max-w-6xl mx-auto space-y-8">
          <div className="text-center space-y-2">
            <div className="text-xs font-bold text-[#9B2C2C] tracking-wider">
              PRICING — 明朗会計・買い切り初期構築
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold">
              お店の課題に合わせて選べる3つのプラン
            </h2>
            <p className="text-xs sm:text-sm text-[#6E685F]">
              実績掲載にご協力いただける店舗・施設様向けにモニター特別価格（税込）にてご提供中です
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {/* Tier 1: Light */}
            <div className="border border-[#D8D2C7] rounded-2xl p-6 bg-[#FAF8F5] flex flex-col justify-between">
              <div className="space-y-4">
                <div>
                  <div className="text-xs font-bold text-[#6E685F]">ライトプラン（最小構成）</div>
                  <div className="mt-2 flex items-baseline gap-2">
                    <span className="text-xs line-through text-[#6E685F]">通常 15,000円</span>
                    <span className="text-3xl font-bold text-[#22201E]">9,800</span>
                    <span className="text-xs font-bold">円（税込）</span>
                  </div>
                  <p className="text-xs text-[#6E685F] mt-1">
                    まずは見栄えの良いリッチメニューと基本設定を整えたい店舗様へ
                  </p>
                </div>

                <ul className="space-y-2.5 text-xs border-t border-[#E2DDD3] pt-4">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#2F6B48] shrink-0 mt-0.5" />
                    <span>LINE公式アカウント初期設定（プロフィール・営業時間・地図）</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#2F6B48] shrink-0 mt-0.5" />
                    <span>丁寧な敬語の「友だち追加あいさつ文」作成＆設定</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#2F6B48] shrink-0 mt-0.5" />
                    <span>オリジナル6分割リッチメニュー画像制作＆タップ設定</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#2F6B48] shrink-0 mt-0.5" />
                    <span>レジ横にすぐ置ける「友だち追加QRコード」印刷用データ</span>
                  </li>
                </ul>
              </div>

              <button
                type="button"
                onClick={() => choosePlanAndScroll("light_9800")}
                className="mt-6 w-full py-3 rounded-xl border border-[#22201E] bg-white hover:bg-[#F7F5F0] text-xs font-bold transition"
              >
                ライト（9,800円）を選択する
              </button>
            </div>

            {/* Tier 2: Standard (Recommended) */}
            <div className="border-2 border-[#9B2C2C] rounded-2xl p-6 bg-white shadow-md relative flex flex-col justify-between">
              <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-[#9B2C2C] text-white text-[11px] font-bold px-4 py-1 rounded-full">
                一番人気・サロン／整骨院／地域店におすすめ
              </div>

              <div className="space-y-4">
                <div>
                  <div className="text-xs font-bold text-[#9B2C2C]">スタンダード（集客＆リピート自動化）</div>
                  <div className="mt-2 flex items-baseline gap-2">
                    <span className="text-xs line-through text-[#6E685F]">通常 29,800円</span>
                    <span className="text-3xl font-bold text-[#9B2C2C]">19,800</span>
                    <span className="text-xs font-bold">円（税込）</span>
                  </div>
                  <p className="text-xs text-[#6E685F] mt-1">
                    電話問い合わせ削減＋ポイントカード＆初回クーポンで常連化まで丸ごと構築
                  </p>
                </div>

                <ul className="space-y-2.5 text-xs border-t border-[#E2DDD3] pt-4">
                  <li className="flex items-start gap-2 font-bold">
                    <CheckCircle2 className="w-4 h-4 text-[#9B2C2C] shrink-0 mt-0.5" />
                    <span>ライトプランの全内容を含む</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#9B2C2C] shrink-0 mt-0.5" />
                    <span>よくある質問の自動応答設定（料金・営業時間・駐車場・予約方法・キャンセル）</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#9B2C2C] shrink-0 mt-0.5" />
                    <span>ショップカード（来店ポイント）＆友だち追加クーポンの構築</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#9B2C2C] shrink-0 mt-0.5" />
                    <span>スマホで簡単にお知らせ配信できる「1枚図解マニュアル」付き</span>
                  </li>
                </ul>
              </div>

              <button
                type="button"
                onClick={() => choosePlanAndScroll("standard_19800")}
                className="mt-6 w-full py-3.5 rounded-xl bg-[#9B2C2C] hover:bg-[#7F2222] text-white text-xs font-bold shadow transition"
              >
                スタンダード（19,800円）を選択する
              </button>
            </div>

            {/* Tier 3: Inbound + LINE Bundle */}
            <div className="border-2 border-[#22201E] rounded-2xl p-6 bg-[#FAF8F5] relative flex flex-col justify-between">
              <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-[#22201E] text-white text-[11px] font-bold px-4 py-1 rounded-full">
                観光エリア飲食店・インバウンド対策決定版
              </div>

              <div className="space-y-4">
                <div>
                  <div className="text-xs font-bold text-[#22201E]">
                    インバウンド完全対応（LINE構築＋安心予約）
                  </div>
                  <div className="mt-2 flex items-baseline gap-2">
                    <span className="text-xs line-through text-[#6E685F]">通常 45,000円</span>
                    <span className="text-3xl font-bold text-[#22201E]">29,800</span>
                    <span className="text-xs font-bold">円（税込）</span>
                  </div>
                  <p className="text-xs text-[#6E685F] mt-1">
                    日本人常連向けLINE構築に加え、外国人客の予約・アレルギー・お通しトラブルを一掃
                  </p>
                </div>

                <ul className="space-y-2.5 text-xs border-t border-[#E2DDD3] pt-4">
                  <li className="flex items-start gap-2 font-bold">
                    <CheckCircle2 className="w-4 h-4 text-[#22201E] shrink-0 mt-0.5" />
                    <span>スタンダードプランの全内容を含む</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#22201E] shrink-0 mt-0.5" />
                    <span>
                      <strong>専用4言語予約ページ（英・韓・繁・簡）発行</strong>（Googleマップ・IG設置用）
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#22201E] shrink-0 mt-0.5" />
                    <span>
                      <strong>固定辞書による多言語事前確認</strong>（ヴィーガン・鰹出汁不可等の自動お断り機能＋LINE日本語ワンタップ承認）
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#22201E] shrink-0 mt-0.5" />
                    <span>
                      当日朝9:30の外国語ドタキャン防止リマインドメール＋<strong>店名入り4言語卓上案内PDF</strong>
                    </span>
                  </li>
                  <li className="text-[11px] text-[#6E685F] bg-white p-2 rounded border border-[#E2DDD3]">
                    ※予約システム利用料：初月無料（2ヶ月目以降 システム保守 1,980円/月・<strong>送客手数料ずっと0円</strong>）
                  </li>
                </ul>
              </div>

              <button
                type="button"
                onClick={() => choosePlanAndScroll("inbound_29800")}
                className="mt-6 w-full py-3.5 rounded-xl bg-[#22201E] hover:bg-[#3A3734] text-white text-xs font-bold transition"
              >
                インバウンド対応（29,800円）を選択する
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 5-Question Mobile-Friendly Order / Consultation Form */}
      <section id="order-form" className="max-w-3xl mx-auto px-4 py-14">
        <div className="bg-white border border-[#E2DDD3] rounded-2xl p-6 sm:p-8 shadow-sm">
          <div className="border-b border-[#E2DDD3] pb-4 mb-6">
            <div className="text-xs font-bold text-[#9B2C2C] mb-1">
              スマホで3分・パソコン操作不要
            </div>
            <h2 className="text-xl sm:text-2xl font-bold">
              丸投げ5問ヒアリング＆モニターお申し込みフォーム
            </h2>
            <p className="text-xs text-[#6E685F] mt-1">
              料金表や店内のお写真は、お申し込み後に届く自動返信メール（またはInstagram/LINE）へスマホ写真を送るだけで完了します。
            </p>
          </div>

          {submittedResult?.done ? (
            <div className="py-8 text-center space-y-4">
              <CheckCircle2 className="w-12 h-12 text-[#2F6B48] mx-auto" />
              <h3 className="text-lg font-bold">お申し込み・ヒアリングを受け付けました！</h3>
              <p className="text-xs sm:text-sm text-[#6E685F] leading-relaxed max-w-md mx-auto">
                ご入力いただいたメールアドレス宛に確認メールをお送りしました。24時間以内に担当者よりご連絡いたします。料金表のスマホ写真をお手元にご用意してお待ちください。
              </p>
              {submittedResult.checkoutUrl && (
                <div className="pt-2">
                  <a
                    href={submittedResult.checkoutUrl}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#9B2C2C] text-white text-sm font-bold shadow"
                  >
                    <span>続けてオンライン決済（Stripe）へ進む</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              )}
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5 text-xs sm:text-sm">
              {/* Plan Selector */}
              <div>
                <label className="block font-bold mb-1.5">ご希望のプラン *</label>
                <select
                  value={selectedPlan}
                  onChange={(e) => setSelectedPlan(e.target.value as PlanCode)}
                  className="w-full px-3 py-2.5 rounded-lg border border-[#D8D2C7] bg-[#FAF8F5] font-bold focus:outline-none focus:border-[#22201E]"
                >
                  <option value="light_9800">ライトプラン（先着モニター 9,800円 税込）</option>
                  <option value="standard_19800">
                    【人気No.1】スタンダードプラン（先着モニター 19,800円 税込）
                  </option>
                  <option value="inbound_29800">
                    【飲食店特化】インバウンド完全対応＋安心予約連携（先着モニター 29,800円 税込）
                  </option>
                  <option value="free_consult">
                    まずは無料相談／店名入り4言語案内シートを希望（0円）
                  </option>
                </select>
              </div>

              {/* Q1 */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold mb-1">① お店・教室のお名前 *</label>
                  <input
                    type="text"
                    required
                    value={shopName}
                    onChange={(e) => setShopName(e.target.value)}
                    placeholder="例：炭火焼鳥 縁 ／ 美容室〇〇"
                    className="w-full px-3 py-2 rounded-lg border border-[#D8D2C7]"
                  />
                </div>
                <div>
                  <label className="block font-bold mb-1">業種 *</label>
                  <select
                    value={industry}
                    onChange={(e) => setIndustry(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-[#D8D2C7] bg-white"
                  >
                    <option>個人飲食店（居酒屋・焼鳥・和食・カフェ等）</option>
                    <option>美容室・ネイル・アイラッシュ・サロン</option>
                    <option>整骨院・整体・鍼灸・クリニック</option>
                    <option>教室・スクール・その他店舗</option>
                  </select>
                </div>
              </div>

              {/* Q2 & Contact */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold mb-1">② ご連絡先メールアドレス *</label>
                  <input
                    type="email"
                    required
                    value={contactEmail}
                    onChange={(e) => setContactEmail(e.target.value)}
                    placeholder="owner@example.com"
                    className="w-full px-3 py-2 rounded-lg border border-[#D8D2C7]"
                  />
                </div>
                <div>
                  <label className="block font-bold mb-1">
                    Instagramアカウント または LINE（任意）
                  </label>
                  <input
                    type="text"
                    value={snsOrLine}
                    onChange={(e) => setSnsOrLine(e.target.value)}
                    placeholder="例：@yakitori_enishi"
                    className="w-full px-3 py-2 rounded-lg border border-[#D8D2C7]"
                  />
                </div>
              </div>

              {/* Q3 */}
              <div>
                <label className="block font-bold mb-1">
                  ③ 営業時間・定休日・Googleマップのリンク（分かる範囲でOK）
                </label>
                <input
                  type="text"
                  value={hoursAndMap}
                  onChange={(e) => setHoursAndMap(e.target.value)}
                  placeholder="例：17:30〜23:00 水曜定休 ／ Googleマップで「祇園 焼鳥 縁」で検索"
                  className="w-full px-3 py-2 rounded-lg border border-[#D8D2C7]"
                />
              </div>

              {/* Q4 */}
              <div>
                <label className="block font-bold mb-1.5">
                  ④ 画面下の6分割リッチメニューに入れたいボタン（タップで選択・おまかせ可）
                </label>
                <div className="flex flex-wrap gap-2">
                  {DEFAULT_BUTTON_OPTIONS.map((btn) => {
                    const active = menuButtons.includes(btn);
                    return (
                      <button
                        key={btn}
                        type="button"
                        onClick={() => toggleMenuBtn(btn)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition ${
                          active
                            ? "bg-[#22201E] text-white border-[#22201E]"
                            : "bg-[#F7F5F0] text-[#22201E] border-[#D8D2C7]"
                        }`}
                      >
                        {active ? "✓ " : "+ "}
                        {btn}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Q5 */}
              <div>
                <label className="block font-bold mb-1">⑤ ご希望の雰囲気・メインカラー</label>
                <select
                  value={themePreference}
                  onChange={(e) => setThemePreference(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-[#D8D2C7] bg-white"
                >
                  <option>和風・落ち着いた雰囲気（和紙×臙脂・居酒屋／和食向け）</option>
                  <option>上品・シンプル（ベージュ×ブラウン・美容サロン向け）</option>
                  <option>清潔感・安心感（グリーン×ホワイト・整骨院／教室向け）</option>
                  <option>お店の写真やロゴに合わせておまかせしたい</option>
                </select>
              </div>

              <div>
                <label className="block font-bold mb-1">
                  その他ご要望（お通し金額・現金のみ・特典内容など何でもご記入ください）
                </label>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="例：お通し500円と現金のみの案内も入れたいです。初回クーポンは1ドリンク無料にしたいです。"
                  className="w-full px-3 py-2 rounded-lg border border-[#D8D2C7]"
                />
              </div>

              {errorMsg && (
                <div className="p-3 rounded-lg bg-[#FDF2F2] border border-[#9B2C2C] text-[#9B2C2C] text-xs">
                  {errorMsg}
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-4 rounded-xl bg-[#9B2C2C] hover:bg-[#7F2222] text-white font-bold text-sm shadow transition flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-4 h-4" />
                <span>{submitting ? "送信中..." : "この内容で申し込む／無料相談する"}</span>
              </button>

              <div className="flex items-center justify-center gap-2 text-[11px] text-[#6E685F]">
                <ShieldCheck className="w-4 h-4 text-[#2F6B48]" />
                <span>無理な営業は一切いたしません。内容確認後のキャンセルも可能です。</span>
              </div>
            </form>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#E2DDD3] bg-white py-8 px-4 text-xs text-[#6E685F]">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-4">
          <div>© 安心予約サポート（オンライン全国対応）｜お問合せ：hxiuying960@gmail.com</div>
          <div className="flex flex-wrap items-center gap-4">
            <Link href="/demo" className="hover:text-[#22201E]">
              4言語予約デモ
            </Link>
            <Link href="/card" className="hover:text-[#22201E]">
              無料4言語案内シートPDF作成
            </Link>
            <Link href="/legal" className="hover:text-[#22201E]">
              特定商取引法に基づく表記・プライバシーポリシー
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
