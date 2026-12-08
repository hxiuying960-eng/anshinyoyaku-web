"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { Check, Copy, Eye, FileText, SlidersHorizontal } from "lucide-react";
import BookingClient from "@/components/BookingClient";
import { BLOCKABLE_OPTIONS, HOUSE_RULES } from "@/lib/dictionary";
import type { ShopRow } from "@/lib/supabase";

export default function DemoContainer({
  initialName,
  initialRules,
  initialBlock,
  isCleanMode,
}: {
  initialName: string;
  initialRules: string[];
  initialBlock: string[];
  isCleanMode: boolean;
}) {
  const [shopName, setShopName] = useState(initialName);
  const [activeRules, setActiveRules] = useState<string[]>(initialRules);
  const [blockedIds, setBlockedIds] = useState<string[]>(initialBlock);
  const [copied, setCopied] = useState(false);

  const queryString = useMemo(() => {
    const params = new URLSearchParams();
    params.set("name", shopName);
    params.set("rules", activeRules.join(","));
    params.set("block", blockedIds.join(","));
    return params.toString();
  }, [shopName, activeRules, blockedIds]);

  const cleanSharePath = `/demo?${queryString}&clean=1`;
  const cardPath = `/card?${queryString}`;

  const virtualShop: ShopRow = useMemo(
    () => ({
      id: "00000000-0000-0000-0000-000000000099",
      slug: "__demo__",
      name_jp: shopName || "炭火焼鳥 縁（ENISHI）京都・祇園",
      owner_email: "demo@example.com",
      line_user_id: "Uxxxx",
      blocked_dietary_ids: blockedIds,
      active_house_rule_ids: activeRules,
      time_slots: ["17:30", "18:00", "18:30", "19:00", "19:30", "20:00", "20:30", "21:00"],
    }),
    [shopName, blockedIds, activeRules]
  );

  function toggleList(
    list: string[],
    setList: React.Dispatch<React.SetStateAction<string[]>>,
    id: string
  ) {
    setList((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  }

  async function handleCopyCleanUrl() {
    const origin = typeof window !== "undefined" ? window.location.origin : "";
    await navigator.clipboard.writeText(`${origin}${cleanSharePath}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div>
      {!isCleanMode && (
        <div className="bg-[#22201E] text-white border-b border-[#3A3734] print:hidden">
          <div className="max-w-4xl mx-auto px-4 py-4 space-y-3 text-xs">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 font-bold text-sm text-[#F7F5F0]">
                <SlidersHorizontal className="w-4 h-4 text-[#E57373]" />
                <span>営業・DM用 10秒カスタム生成バー（店主送付時は非表示になります）</span>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleCopyCleanUrl}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#9B2C2C] hover:bg-[#7F2222] text-white font-semibold transition"
                >
                  {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? "コピー完了！" : "店主送付用クリーンURLをコピー"}</span>
                </button>
                <Link
                  href={cleanSharePath}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#3A3734] hover:bg-[#4F4B47] text-white font-medium transition"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>スクショ用クリーン表示</span>
                </Link>
                <Link
                  href={cardPath}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white text-[#22201E] hover:bg-[#F7F5F0] font-bold transition"
                >
                  <FileText className="w-3.5 h-3.5 text-[#9B2C2C]" />
                  <span>4言語テーブル案内カード(PDF)生成</span>
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-1">
              <div>
                <label className="block text-[11px] text-[#BDB7AD] mb-1">
                  ① ターゲット店舗名（即時反映）
                </label>
                <input
                  type="text"
                  value={shopName}
                  onChange={(e) => setShopName(e.target.value)}
                  placeholder="例：炭火焼鳥 とり新 浅草本店"
                  className="w-full px-2.5 py-1.5 rounded bg-[#161514] border border-[#4F4B47] text-white text-xs focus:outline-none focus:border-white"
                />
              </div>

              <div>
                <div className="text-[11px] text-[#BDB7AD] mb-1">
                  ② 自動お断りする食事制限
                </div>
                <div className="flex flex-wrap gap-1">
                  {BLOCKABLE_OPTIONS.map((opt) => {
                    const active = blockedIds.includes(opt.id);
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => toggleList(blockedIds, setBlockedIds, opt.id)}
                        className={`px-2 py-1 rounded text-[11px] border transition ${
                          active
                            ? "bg-[#9B2C2C] border-[#9B2C2C] text-white"
                            : "bg-[#161514] border-[#4F4B47] text-[#BDB7AD]"
                        }`}
                      >
                        {opt.jpLabel}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <div className="text-[11px] text-[#BDB7AD] mb-1">
                  ③ 事前同意を取るハウスルール
                </div>
                <div className="flex flex-wrap gap-1">
                  {HOUSE_RULES.map((rule) => {
                    const active = activeRules.includes(rule.id);
                    return (
                      <button
                        key={rule.id}
                        type="button"
                        onClick={() => toggleList(activeRules, setActiveRules, rule.id)}
                        className={`px-2 py-1 rounded text-[11px] border transition ${
                          active
                            ? "bg-[#F7F5F0] border-[#F7F5F0] text-[#22201E] font-semibold"
                            : "bg-[#161514] border-[#4F4B47] text-[#BDB7AD]"
                        }`}
                      >
                        {rule.jpShort}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <BookingClient shop={virtualShop} isDemoPreview />
    </div>
  );
}
