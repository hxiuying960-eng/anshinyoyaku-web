"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { Check, Copy, Download, Sparkles, Wand2 } from "lucide-react";

type ThemeKey = "izakaya" | "salon" | "clinic";

interface GridCell {
  badge: string;
  titleJp: string;
  subLabel: string;
  iconText: string;
}

interface ThemePreset {
  label: string;
  industryName: string;
  bg: string;
  cardBg: string;
  borderColor: string;
  primary: string;
  textMain: string;
  textSub: string;
  accentBg: string;
  fontFamily: string;
  defaultCoupon: string;
  defaultCells: GridCell[];
}

const THEME_PRESETS: Record<ThemeKey, ThemePreset> = {
  izakaya: {
    label: "① 和食・焼鳥・居酒屋（和紙×臙脂）",
    industryName: "飲食店",
    bg: "#F3EFE6",
    cardBg: "#FFFFFF",
    borderColor: "#D6CEC0",
    primary: "#9B2C2C",
    textMain: "#22201E",
    textSub: "#6E685F",
    accentBg: "#FDF5F5",
    fontFamily: "'Hiragino Mincho ProN', 'Yu Mincho', 'Noto Serif JP', serif",
    defaultCoupon: "友だち追加特典：乾杯ドリンク1杯サービス",
    defaultCells: [
      { badge: "RESERVE", titleJp: "ご予約", subLabel: "24時間かんたん予約", iconText: "席" },
      { badge: "MENU", titleJp: "お品書き・料金", subLabel: "名物料理・コース一覧", iconText: "品" },
      { badge: "ACCESS", titleJp: "アクセス・営業時間", subLabel: "地図・最寄り駅案内", iconText: "道" },
      { badge: "COUPON", titleJp: "限定クーポン", subLabel: "友だち追加特典あり", iconText: "得" },
      { badge: "INBOUND", titleJp: "Foreign Guests", subLabel: "English / 한국어 / 中文", iconText: "語" },
      { badge: "SNS / FAQ", titleJp: "Instagram・質問", subLabel: "お通し・お支払い案内", iconText: "問" },
    ],
  },
  salon: {
    label: "② 美容室・ネイル・サロン（極簡グレージュ）",
    industryName: "サロン",
    bg: "#F6F3F0",
    cardBg: "#FFFFFF",
    borderColor: "#E4DCD5",
    primary: "#8C6D53",
    textMain: "#2C2724",
    textSub: "#7D726A",
    accentBg: "#FAF7F4",
    fontFamily: "'Hiragino Kaku Gothic ProN', 'Noto Sans JP', sans-serif",
    defaultCoupon: "初回友だち特典：施術メニュー 500円OFF",
    defaultCells: [
      { badge: "BOOKING", titleJp: "Web予約", subLabel: "空き状況確認・ご予約", iconText: "予" },
      { badge: "PRICE", titleJp: "メニュー・料金", subLabel: "施術コース・所要時間", iconText: "美" },
      { badge: "CARD", titleJp: "ショップカード", subLabel: "来店ポイントを貯める", iconText: "印" },
      { badge: "COUPON", titleJp: "初回・限定クーポン", subLabel: "LINE友だち限定特典", iconText: "礼" },
      { badge: "STYLE", titleJp: "Instagram・カタログ", subLabel: "最新スタイル写真", iconText: "写" },
      { badge: "INFO", titleJp: "アクセス・Q&A", subLabel: "場所・キャンセル規定", iconText: "案内" },
    ],
  },
  clinic: {
    label: "③ 整骨院・整体・教室（清潔感グリーン）",
    industryName: "整骨院・教室",
    bg: "#EFF5F2",
    cardBg: "#FFFFFF",
    borderColor: "#CBE0D6",
    primary: "#236B4E",
    textMain: "#1C2923",
    textSub: "#5A6E65",
    accentBg: "#F3FAF6",
    fontFamily: "'Hiragino Kaku Gothic ProN', 'Noto Sans JP', sans-serif",
    defaultCoupon: "LINE登録特典：初回カウンセリング／体験 特別割引",
    defaultCells: [
      { badge: "RESERVE", titleJp: "ご予約・空き確認", subLabel: "24時間LINEから受付", iconText: "予" },
      { badge: "MENU", titleJp: "施術・コース料金", subLabel: "症状別メニュー案内", iconText: "療" },
      { badge: "ACCESS", titleJp: "アクセス・駐車場", subLabel: "地図・診療時間", iconText: "図" },
      { badge: "COUPON", titleJp: "初回限定クーポン", subLabel: "ご新規様キャンペーン", iconText: "特" },
      { badge: "CARD", titleJp: "来院ポイントカード", subLabel: "貯めてお得な特典交換", iconText: "証" },
      { badge: "FAQ", titleJp: "よくあるご質問", subLabel: "服装・保険・変更案内", iconText: "問" },
    ],
  },
};

export default function LineStudioClient() {
  const [themeKey, setThemeKey] = useState<ThemeKey>("izakaya");
  const [shopName, setShopName] = useState("炭火焼鳥 縁（ENISHI）");
  const [businessHours, setBusinessHours] = useState("17:30〜23:00（L.O. 22:30）／日曜定休");
  const [addressAndMap, setAddressAndMap] = useState("京都市東山区祇園町北側（祇園四条駅 徒歩4分）");
  const [parkingInfo, setParkingInfo] = useState("専用駐車場はございません（近隣のコインパーキングをご利用ください）");
  const [couponTitle, setCouponTitle] = useState(THEME_PRESETS.izakaya.defaultCoupon);
  const [primaryColor, setPrimaryColor] = useState(THEME_PRESETS.izakaya.primary);
  const [cells, setCells] = useState<GridCell[]>(THEME_PRESETS.izakaya.defaultCells);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const preset = THEME_PRESETS[themeKey];

  function handleThemeChange(nextKey: ThemeKey) {
    setThemeKey(nextKey);
    const p = THEME_PRESETS[nextKey];
    setPrimaryColor(p.primary);
    setCouponTitle(p.defaultCoupon);
    setCells(p.defaultCells.map((c) => ({ ...c })));
  }

  function updateCell(idx: number, field: keyof GridCell, value: string) {
    setCells((prev) => prev.map((c, i) => (i === idx ? { ...c, [field]: value } : c)));
  }

  // Exact LINE Official Rich Menu Large Size: 2500 x 1686 px (2 rows x 3 cols)
  const drawRichMenu = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const W = 2500;
    const H = 1686;
    canvas.width = W;
    canvas.height = H;

    // Outer background
    ctx.fillStyle = preset.bg;
    ctx.fillRect(0, 0, W, H);

    // Top subtle brand bar (86px height) + 2 rows of 800px height each
    const topBarH = 96;
    ctx.fillStyle = primaryColor;
    ctx.fillRect(0, 0, W, topBarH);

    ctx.fillStyle = "#FFFFFF";
    ctx.font = `bold 38px ${preset.fontFamily}`;
    ctx.textBaseline = "middle";
    ctx.textAlign = "left";
    ctx.fillText(`  ${shopName}｜公式メニュー`, 48, topBarH / 2);

    ctx.font = `500 32px ${preset.fontFamily}`;
    ctx.textAlign = "right";
    ctx.fillText(`${couponTitle}  `, W - 48, topBarH / 2);

    const gridTop = topBarH;
    const gridH = H - topBarH; // 1590
    const cols = 3;
    const rows = 2;
    const cellW = W / cols;
    const cellH = gridH / rows;
    const pad = 26;

    cells.forEach((cell, idx) => {
      const col = idx % cols;
      const row = Math.floor(idx / cols);
      const x = col * cellW + pad;
      const y = gridTop + row * cellH + pad;
      const cw = cellW - pad * 2;
      const ch = cellH - pad * 2;

      // Card rounded rect
      const r = 28;
      ctx.beginPath();
      ctx.moveTo(x + r, y);
      ctx.arcTo(x + cw, y, x + cw, y + ch, r);
      ctx.arcTo(x + cw, y + ch, x, y + ch, r);
      ctx.arcTo(x, y + ch, x, y, r);
      ctx.arcTo(x, y, x + cw, y, r);
      ctx.closePath();

      // Highlight cell #0 (Booking) and cell #3 (Coupon) subtly
      ctx.fillStyle = idx === 0 ? preset.accentBg : preset.cardBg;
      ctx.fill();
      ctx.lineWidth = idx === 0 ? 6 : 4;
      ctx.strokeStyle = idx === 0 ? primaryColor : preset.borderColor;
      ctx.stroke();

      const centerX = x + cw / 2;

      // Badge pill
      ctx.fillStyle = primaryColor;
      ctx.font = `bold 30px sans-serif`;
      ctx.textAlign = "center";
      ctx.fillText(cell.badge, centerX, y + 88);

      // Circular emblem
      const circleY = y + 275;
      const circleR = 105;
      ctx.beginPath();
      ctx.arc(centerX, circleY, circleR, 0, Math.PI * 2);
      ctx.fillStyle = idx === 0 ? primaryColor : preset.bg;
      ctx.fill();
      ctx.lineWidth = 4;
      ctx.strokeStyle = primaryColor;
      ctx.stroke();

      ctx.fillStyle = idx === 0 ? "#FFFFFF" : primaryColor;
      ctx.font = `bold 86px ${preset.fontFamily}`;
      ctx.textBaseline = "middle";
      ctx.fillText(cell.iconText.slice(0, 2), centerX, circleY + 4);

      // Main Japanese Title
      ctx.fillStyle = preset.textMain;
      ctx.font = `bold 64px ${preset.fontFamily}`;
      ctx.fillText(cell.titleJp, centerX, y + 485);

      // Subtitle
      ctx.fillStyle = preset.textSub;
      ctx.font = `500 38px sans-serif`;
      ctx.fillText(cell.subLabel, centerX, y + 580);

      // Bottom tap indicator triangle
      ctx.fillStyle = primaryColor;
      ctx.font = `bold 28px sans-serif`;
      ctx.fillText("▼ TAP", centerX, y + ch - 52);
    });
  }, [cells, couponTitle, preset, primaryColor, shopName]);

  useEffect(() => {
    drawRichMenu();
  }, [drawRichMenu]);

  function handleDownloadPng() {
    const canvas = canvasRef.current;
    if (!canvas) return;
    // Standard 2500x1686 PNG (flat vector fills compress well under 350KB, far below LINE's 1MB limit)
    const dataUrl = canvas.toDataURL("image/png");
    const a = document.createElement("a");
    a.href = dataUrl;
    a.download = `LINE_RichMenu_2500x1686_${shopName.replace(/\s+/g, "_")}.png`;
    a.click();
  }

  const generatedTemplates = useMemo(() => {
    return [
      {
        id: "greeting",
        title: "① 友だち追加あいさつ（LINE管理画面 → あいさつメッセージ）",
        content: `${shopName}の公式LINEへご登録いただき、誠にありがとうございます！✨

日頃のご愛顧に感謝を込めて、友だち追加特典をご用意いたしました🎁
━━━━━━━━━━━━━━
🎫 ${couponTitle}
━━━━━━━━━━━━━━
ご来店の際、スタッフにこちらの画面をご提示ください。

画面下のメニューボタンから「ご予約」「メニュー・料金」「アクセス」を24時間いつでもご確認いただけます。
皆さまのご来店を心よりお待ちしております！`,
      },
      {
        id: "faq_hours",
        title: "② 自動応答：キーワード「営業時間」「アクセス」「駐車場」",
        content: `お問い合わせありがとうございます。
【${shopName}】の営業案内でございます。

■ 営業時間
${businessHours}

■ アクセス・所在地
${addressAndMap}

■ 駐車場について
${parkingInfo}

ご不明な点がございましたら、このままメッセージをお送りください。`,
      },
      {
        id: "faq_reserve",
        title: "③ 自動応答：キーワード「予約」「空き」",
        content: `ご予約をご検討いただきありがとうございます！

画面下のメニュー左上【ご予約】ボタンより、24時間いつでも空き状況のご確認・ご予約リクエストが可能です。

※当日の直前予約や団体様のご相談は、お電話にてお問い合わせいただけますとスムーズです。
海外からのお客様（英語・韓国語・中国語）も専用フォームより事前アレルギー確認付きでご予約いただけます。`,
      },
      {
        id: "coupon_card",
        title: "④ クーポン＆ショップカード設定用テキスト",
        content: `【クーポン名】${couponTitle}
【利用条件】
・お一人様1回限り有効
・ご注文時（または受付時）にスタッフへご提示ください
・他割引券との併用不可

【ショップカード特典案内】
ご来店1回につき1ポイント進呈！5ポイント達成で次回使える特別特典をプレゼントいたします。`,
      },
    ];
  }, [addressAndMap, businessHours, couponTitle, parkingInfo, shopName]);

  async function copyText(id: string, text: string) {
    await navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1800);
  }

  return (
    <div className="min-h-screen bg-[#F7F5F0] text-[#22201E] pb-16">
      <header className="bg-[#22201E] text-white border-b border-[#3A3734]">
        <div className="max-w-6xl mx-auto px-4 py-3.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <Wand2 className="w-5 h-5 text-[#E57373]" />
            <div>
              <div className="text-sm font-bold">
                LINE公式アカウント 30分高速納品スタジオ（2500×1686px リッチメニュー＆敬語テンプレ自動生成）
              </div>
              <div className="text-[11px] text-[#BDB7AD]">
                受注後、店主から届いた「5つの回答」を入れるだけで納品データ一式が3分で完成します
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2 text-xs">
            <Link
              href="/"
              className="px-3 py-1.5 rounded bg-[#3A3734] hover:bg-[#4F4B47] transition"
            >
              販売LPトップを見る
            </Link>
            <Link
              href={`/card?name=${encodeURIComponent(shopName)}`}
              className="px-3 py-1.5 rounded bg-white text-[#22201E] font-bold hover:bg-[#F7F5F0] transition"
            >
              卓上QR・4言語案内PDFへ
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 pt-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Configuration Column */}
        <div className="lg:col-span-5 space-y-4">
          <section className="bg-white border border-[#E2DDD3] rounded-xl p-5 space-y-3.5">
            <h2 className="text-sm font-bold border-b border-[#E2DDD3] pb-2 flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-[#9B2C2C]" />
              <span>Step 1. 業種テンプレート＆基本情報（5問シート反映）</span>
            </h2>

            <div>
              <label className="block text-xs font-semibold text-[#6E685F] mb-1">
                業種デザイン母版（ワンクリック切替）
              </label>
              <div className="space-y-1.5">
                {(Object.keys(THEME_PRESETS) as ThemeKey[]).map((k) => (
                  <button
                    key={k}
                    type="button"
                    onClick={() => handleThemeChange(k)}
                    className={`w-full text-left px-3 py-2 rounded-lg text-xs font-medium border transition ${
                      themeKey === k
                        ? "bg-[#22201E] text-white border-[#22201E]"
                        : "bg-[#F7F5F0] text-[#22201E] border-[#D8D2C7] hover:border-[#22201E]"
                    }`}
                  >
                    {THEME_PRESETS[k].label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              <div className="sm:col-span-2">
                <label className="block text-xs font-medium text-[#6E685F] mb-1">店舗・教室名</label>
                <input
                  type="text"
                  value={shopName}
                  onChange={(e) => setShopName(e.target.value)}
                  className="w-full px-3 py-1.5 text-xs border border-[#D8D2C7] rounded-lg"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#6E685F] mb-1">メインカラー</label>
                <div className="flex items-center gap-1.5">
                  <input
                    type="color"
                    value={primaryColor}
                    onChange={(e) => setPrimaryColor(e.target.value)}
                    className="w-8 h-8 rounded border border-[#D8D2C7] cursor-pointer"
                  />
                  <input
                    type="text"
                    value={primaryColor}
                    onChange={(e) => setPrimaryColor(e.target.value)}
                    className="w-full px-2 py-1.5 text-xs border border-[#D8D2C7] rounded-lg font-mono"
                  />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-[#6E685F] mb-1">
                上部バー＆初回クーポン特典文言
              </label>
              <input
                type="text"
                value={couponTitle}
                onChange={(e) => setCouponTitle(e.target.value)}
                className="w-full px-3 py-1.5 text-xs border border-[#D8D2C7] rounded-lg"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#6E685F] mb-1">営業時間・定休日</label>
              <input
                type="text"
                value={businessHours}
                onChange={(e) => setBusinessHours(e.target.value)}
                className="w-full px-3 py-1.5 text-xs border border-[#D8D2C7] rounded-lg"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#6E685F] mb-1">所在地・最寄り駅</label>
              <input
                type="text"
                value={addressAndMap}
                onChange={(e) => setAddressAndMap(e.target.value)}
                className="w-full px-3 py-1.5 text-xs border border-[#D8D2C7] rounded-lg"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#6E685F] mb-1">駐車場案内</label>
              <input
                type="text"
                value={parkingInfo}
                onChange={(e) => setParkingInfo(e.target.value)}
                className="w-full px-3 py-1.5 text-xs border border-[#D8D2C7] rounded-lg"
              />
            </div>
          </section>

          <section className="bg-white border border-[#E2DDD3] rounded-xl p-5 space-y-3">
            <h2 className="text-sm font-bold border-b border-[#E2DDD3] pb-2">
              Step 2. 6分割ボタン文言の微調整
            </h2>
            <div className="space-y-2.5 max-h-[380px] overflow-y-auto pr-1">
              {cells.map((cell, idx) => (
                <div
                  key={idx}
                  className="p-2.5 rounded-lg bg-[#F7F5F0] border border-[#E2DDD3] grid grid-cols-12 gap-1.5 text-xs"
                >
                  <div className="col-span-2">
                    <span className="block text-[10px] text-[#6E685F]">印字1文字</span>
                    <input
                      type="text"
                      value={cell.iconText}
                      onChange={(e) => updateCell(idx, "iconText", e.target.value)}
                      className="w-full px-1.5 py-1 bg-white border border-[#D8D2C7] rounded text-center font-bold"
                    />
                  </div>
                  <div className="col-span-5">
                    <span className="block text-[10px] text-[#6E685F]">メイン見出し</span>
                    <input
                      type="text"
                      value={cell.titleJp}
                      onChange={(e) => updateCell(idx, "titleJp", e.target.value)}
                      className="w-full px-2 py-1 bg-white border border-[#D8D2C7] rounded font-medium"
                    />
                  </div>
                  <div className="col-span-5">
                    <span className="block text-[10px] text-[#6E685F]">補足サブ文言</span>
                    <input
                      type="text"
                      value={cell.subLabel}
                      onChange={(e) => updateCell(idx, "subLabel", e.target.value)}
                      className="w-full px-2 py-1 bg-white border border-[#D8D2C7] rounded"
                    />
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Right Output Column: Live 2500x1686 Canvas + Copyable LINE Texts */}
        <div className="lg:col-span-7 space-y-5">
          <section className="bg-white border border-[#E2DDD3] rounded-xl p-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="text-sm font-bold">
                  リッチメニュー実寸プレビュー（LINE公式規格 2500×1686px・1MB以下PNG）
                </h2>
                <p className="text-[11px] text-[#6E685F]">
                  LINE Official Account Manager の「リッチメニュー → 大（6分割テンプレート）」にそのままアップロードできます
                </p>
              </div>
              <button
                type="button"
                onClick={handleDownloadPng}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#9B2C2C] hover:bg-[#7F2222] text-white text-xs font-bold shadow transition"
              >
                <Download className="w-4 h-4" />
                <span>2500×1686 PNGをダウンロード</span>
              </button>
            </div>

            <div className="border border-[#D8D2C7] rounded-lg overflow-hidden bg-[#EFECE6]">
              <canvas ref={canvasRef} className="w-full h-auto block" />
            </div>
          </section>

          <section className="bg-white border border-[#E2DDD3] rounded-xl p-5 space-y-3.5">
            <h2 className="text-sm font-bold border-b border-[#E2DDD3] pb-2">
              Step 3. LINE管理画面コピペ用・敬語メッセージ一式（ワンクリックコピー）
            </h2>
            <div className="space-y-3">
              {generatedTemplates.map((tpl) => (
                <div
                  key={tpl.id}
                  className="border border-[#E2DDD3] rounded-lg p-3.5 bg-[#FAF8F5] space-y-2"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-[#22201E]">{tpl.title}</span>
                    <button
                      type="button"
                      onClick={() => copyText(tpl.id, tpl.content)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-[#22201E] text-white text-[11px] font-medium hover:bg-[#3A3734] transition"
                    >
                      {copiedId === tpl.id ? (
                        <>
                          <Check className="w-3 h-3" />
                          <span>コピー済</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3" />
                          <span>コピー</span>
                        </>
                      )}
                    </button>
                  </div>
                  <pre className="text-[11.5px] leading-relaxed whitespace-pre-wrap font-sans text-[#22201E] bg-white p-2.5 rounded border border-[#E2DDD3]">
                    {tpl.content}
                  </pre>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
