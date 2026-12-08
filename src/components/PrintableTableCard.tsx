"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import QRCode from "qrcode";
import { ArrowLeft, Printer, ShieldAlert } from "lucide-react";
import {
  BLOCKABLE_OPTIONS,
  getActiveHouseRules,
  getDictItemsByIds,
  HOUSE_RULES,
} from "@/lib/dictionary";

const CANNOT_ACCOMMODATE_HEADER = {
  jp: "当店では出汁（魚介）・醤油・調理環境の都合上、以下の食事制限には対応いたしかねます",
  en: "Due to our dashi broth (fish), soy sauce, and shared kitchen, we cannot accommodate:",
  ko: "저희 매장은 육수(어패류)·간장 및 조리 환경상 아래 식이제한에 대응이 어렵습니다:",
  "zh-TW": "因本店高湯（含魚介）、醬油及共用廚房限制，恕無法接待以下飲食需求：",
  "zh-CN": "因本店高汤（含鱼介）、酱油及共用厨房限制，暂无法接待以下饮食需求：",
};

export default function PrintableTableCard({
  initialName,
  initialRules,
  initialBlock,
  initialSlug,
}: {
  initialName: string;
  initialRules: string[];
  initialBlock: string[];
  initialSlug?: string;
}) {
  const [shopName, setShopName] = useState(initialName);
  const [ruleIds, setRuleIds] = useState<string[]>(initialRules);
  const [blockIds, setBlockIds] = useState<string[]>(initialBlock);
  const [customQrUrl, setCustomQrUrl] = useState("");
  const [qrSvg, setQrSvg] = useState<string>("");

  const rules = useMemo(() => getActiveHouseRules(ruleIds), [ruleIds]);
  const blockedItems = useMemo(() => getDictItemsByIds(blockIds), [blockIds]);

  const targetBookingUrl = useMemo(() => {
    if (customQrUrl.trim()) return customQrUrl.trim();
    const base =
      typeof window !== "undefined"
        ? window.location.origin
        : process.env.NEXT_PUBLIC_APP_URL || "https://anshinyoyaku.example.com";
    if (initialSlug) {
      return `${base}/${initialSlug}`;
    }
    const params = new URLSearchParams();
    params.set("name", shopName);
    params.set("rules", ruleIds.join(","));
    params.set("block", blockIds.join(","));
    params.set("clean", "1");
    return `${base}/demo?${params.toString()}`;
  }, [customQrUrl, initialSlug, shopName, ruleIds, blockIds]);

  useEffect(() => {
    let active = true;
    QRCode.toString(targetBookingUrl, {
      type: "svg",
      margin: 1,
      width: 116,
      color: { dark: "#22201E", light: "#FFFFFF" },
    })
      .then((svg) => {
        if (active) setQrSvg(svg);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [targetBookingUrl]);

  function toggleList(
    list: string[],
    setList: React.Dispatch<React.SetStateAction<string[]>>,
    id: string
  ) {
    setList((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  }

  return (
    <div className="min-h-screen bg-[#EFECE6] print:bg-white pb-12 print:pb-0">
      {/* Control Bar (Hidden when printing to PDF) */}
      <div className="bg-[#22201E] text-white border-b border-[#3A3734] print:hidden">
        <div className="max-w-4xl mx-auto px-4 py-4 space-y-3 text-xs">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <Link
                href={`/demo?name=${encodeURIComponent(shopName)}&rules=${ruleIds.join(",")}&block=${blockIds.join(",")}`}
                className="inline-flex items-center gap-1 text-[#BDB7AD] hover:text-white transition"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>予約フォームに戻る</span>
              </Link>
              <span className="font-bold text-sm text-[#F7F5F0]">
                4言語 入店ルール＆出汁・アレルギー案内シート（A4 コンビニ印刷・PDF保存用）
              </span>
            </div>

            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#9B2C2C] hover:bg-[#7F2222] text-white font-bold transition shadow"
            >
              <Printer className="w-4 h-4" />
              <span>PDFとして保存 / A4印刷</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
            <div>
              <label className="block text-[11px] text-[#BDB7AD] mb-1">店舗名（シート上部に印字）</label>
              <input
                type="text"
                value={shopName}
                onChange={(e) => setShopName(e.target.value)}
                className="w-full px-2.5 py-1.5 rounded bg-[#161514] border border-[#4F4B47] text-white text-xs focus:outline-none focus:border-white"
              />
            </div>
            <div>
              <label className="block text-[11px] text-[#BDB7AD] mb-1">
                QRコード遷移先URL（空欄ならこの店舗専用予約ページを自動設定）
              </label>
              <input
                type="text"
                value={customQrUrl}
                onChange={(e) => setCustomQrUrl(e.target.value)}
                placeholder={targetBookingUrl}
                className="w-full px-2.5 py-1.5 rounded bg-[#161514] border border-[#4F4B47] text-white text-xs focus:outline-none focus:border-white"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div>
              <div className="text-[11px] text-[#BDB7AD] mb-1">掲載するハウスルール</div>
              <div className="flex flex-wrap gap-1">
                {HOUSE_RULES.map((r) => {
                  const active = ruleIds.includes(r.id);
                  return (
                    <button
                      key={r.id}
                      type="button"
                      onClick={() => toggleList(ruleIds, setRuleIds, r.id)}
                      className={`px-2 py-1 rounded text-[11px] border transition ${
                        active
                          ? "bg-[#F7F5F0] border-[#F7F5F0] text-[#22201E] font-semibold"
                          : "bg-[#161514] border-[#4F4B47] text-[#BDB7AD]"
                      }`}
                    >
                      {r.jpShort}
                    </button>
                  );
                })}
              </div>
            </div>
            <div>
              <div className="text-[11px] text-[#BDB7AD] mb-1">対応不可として明記する食事制限</div>
              <div className="flex flex-wrap gap-1">
                {BLOCKABLE_OPTIONS.map((b) => {
                  const active = blockIds.includes(b.id);
                  return (
                    <button
                      key={b.id}
                      type="button"
                      onClick={() => toggleList(blockIds, setBlockIds, b.id)}
                      className={`px-2 py-1 rounded text-[11px] border transition ${
                        active
                          ? "bg-[#9B2C2C] border-[#9B2C2C] text-white"
                          : "bg-[#161514] border-[#4F4B47] text-[#BDB7AD]"
                      }`}
                    >
                      {b.jpLabel}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Printable A4 Sheet */}
      <div className="max-w-[210mm] mx-auto mt-6 print:mt-0 bg-white border border-[#D8D2C7] print:border-2 print:border-[#22201E] shadow-lg print:shadow-none p-7 sm:p-9 print:p-6">
        {/* Header */}
        <div className="border-b-2 border-[#22201E] pb-3.5 mb-4 flex items-center justify-between gap-4">
          <div>
            <div className="text-[11px] font-semibold text-[#9B2C2C] tracking-widest uppercase">
              Welcome — House Rules &amp; Dietary Information
            </div>
            <h1 className="text-xl sm:text-2xl font-bold text-[#22201E] mt-0.5">{shopName}</h1>
            <div className="text-[11px] text-[#6E685F] mt-0.5">
              ご来店ありがとうございます。気持ちよくお食事いただくため、ご注文前にご確認ください。
            </div>
          </div>
          <div className="w-11 h-11 border-2 border-[#9B2C2C] text-[#9B2C2C] flex flex-col items-center justify-center font-bold leading-tight shrink-0">
            <span className="text-xs">安心</span>
            <span className="text-xs">案内</span>
          </div>
        </div>

        {/* Section 1: House Rules in 4 Languages */}
        {rules.length > 0 && (
          <div className="space-y-2.5 mb-5">
            {rules.map((rule, idx) => (
              <div
                key={rule.id}
                className="border border-[#E2DDD3] rounded-lg p-3 bg-[#FAF8F5]"
              >
                <div className="flex items-center justify-between border-b border-[#E2DDD3] pb-1 mb-1.5">
                  <span className="text-xs font-bold text-[#22201E]">
                    {idx + 1}. {rule.en}
                  </span>
                  <span className="text-[10px] font-medium text-[#6E685F] bg-white px-2 py-0.5 rounded border border-[#E2DDD3] shrink-0 ml-2">
                    日本語確認: {rule.jpLabel}
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-1.5 text-[11px] text-[#22201E]">
                  <div>
                    <span className="font-bold text-[#9B2C2C] mr-1">[한국어]</span>
                    {rule.ko}
                  </div>
                  <div>
                    <span className="font-bold text-[#9B2C2C] mr-1">[繁體]</span>
                    {rule["zh-TW"]}
                  </div>
                  <div>
                    <span className="font-bold text-[#9B2C2C] mr-1">[简体]</span>
                    {rule["zh-CN"]}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Section 2: Strict Dietary & Broth Notice (Zero Mistranslation) */}
        {blockedItems.length > 0 && (
          <div className="border-2 border-[#9B2C2C] rounded-lg p-3.5 bg-[#FDF7F7] mb-5">
            <div className="flex items-start gap-2 mb-2">
              <ShieldAlert className="w-4 h-4 text-[#9B2C2C] shrink-0 mt-0.5" />
              <div className="space-y-0.5 text-[11px]">
                <div className="font-bold text-[#9B2C2C] text-xs">
                  {CANNOT_ACCOMMODATE_HEADER.en}
                </div>
                <div className="text-[#22201E]">
                  <strong>[한국어]</strong> {CANNOT_ACCOMMODATE_HEADER.ko}
                </div>
                <div className="text-[#22201E]">
                  <strong>[繁體 / 简体]</strong> {CANNOT_ACCOMMODATE_HEADER["zh-TW"]}
                </div>
                <div className="text-[10px] text-[#6E685F]">
                  （店主様確認用：{CANNOT_ACCOMMODATE_HEADER.jp}）
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 pt-2 border-t border-[#EEDADA]">
              {blockedItems.map((item) => (
                <div
                  key={item.id}
                  className="bg-white border border-[#E5C6C6] rounded px-2.5 py-1.5 text-[10.5px] leading-snug"
                >
                  <div className="font-bold text-[#9B2C2C]">✕ {item.en}</div>
                  <div className="text-[#22201E]">
                    {item.ko} ／ {item["zh-TW"]}
                  </div>
                  <div className="text-[9.5px] text-[#6E685F]">{item.jp}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Footer Lead-Magnet Hook: QR Code to Online Pre-Check & Booking */}
        <div className="border-t-2 border-[#22201E] pt-3.5 flex items-center justify-between gap-4">
          <div className="space-y-1 text-[11px]">
            <div className="font-bold text-xs text-[#22201E]">
              Online Reservation &amp; Allergy Pre-Check (English / 한국어 / 繁體 / 简体)
            </div>
            <div className="text-[#22201E]">
              次回のご予約・詳細なアレルギー事前申告は右記QRコードより承ります。
            </div>
            <div className="text-[10.5px] text-[#6E685F]">
              온라인 예약 및 알레르기 사전 확인 ・ 線上預約與過敏原事前確認
            </div>
            <div className="text-[9.5px] text-[#6E685F] pt-0.5">
              Powered by 安心予約 (AnshinYoyaku) — Zero-Mistranslation Dictionary System
            </div>
          </div>

          <div className="flex flex-col items-center shrink-0">
            {qrSvg ? (
              <div
                className="w-[104px] h-[104px] border border-[#E2DDD3] p-1 bg-white"
                dangerouslySetInnerHTML={{ __html: qrSvg }}
              />
            ) : (
              <div className="w-[104px] h-[104px] border border-[#E2DDD3] flex items-center justify-center text-[10px] text-[#6E685F]">
                QR Loading...
              </div>
            )}
            <span className="text-[9.5px] font-bold text-[#22201E] mt-1">SCAN TO BOOK</span>
          </div>
        </div>
      </div>
    </div>
  );
}
