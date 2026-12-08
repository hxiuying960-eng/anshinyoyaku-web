"use client";

import React, { useMemo, useState } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  Globe,
  MessageCircle,
  ShieldAlert,
  UtensilsCrossed,
} from "lucide-react";
import type { ShopRow } from "@/lib/supabase";
import {
  ALLERGEN_DICT,
  getActiveHouseRules,
  mapIdsToJapanese,
  type SupportedLang,
} from "@/lib/dictionary";
import { UI_COPY } from "@/lib/i18n";

const LANG_OPTIONS: { code: SupportedLang; label: string }[] = [
  { code: "en", label: "English" },
  { code: "zh-TW", label: "繁體中文" },
  { code: "zh-CN", label: "简体中文" },
  { code: "ko", label: "한국어" },
];

export default function BookingClient({
  shop,
  isDemoPreview = false,
}: {
  shop: ShopRow;
  isDemoPreview?: boolean;
}) {
  const [lang, setLang] = useState<SupportedLang>("en");
  const [guestName, setGuestName] = useState(isDemoPreview ? "Alex Chen" : "");
  const [guestEmail, setGuestEmail] = useState(isDemoPreview ? "alex@example.com" : "");
  const [guestPhone, setGuestPhone] = useState("");
  const [visitDate, setVisitDate] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    return d.toISOString().slice(0, 10);
  });
  const [visitTime, setVisitTime] = useState(shop.time_slots[0] || "18:00");
  const [partySize, setPartySize] = useState(2);

  const [selectedAllergens, setSelectedAllergens] = useState<string[]>([]);
  const [selectedDietary, setSelectedDietary] = useState<string[]>([]);
  const [acceptedRules, setAcceptedRules] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const t = UI_COPY[lang];
  const activeRules = useMemo(
    () => getActiveHouseRules(shop.active_house_rule_ids),
    [shop.active_house_rule_ids]
  );

  // Safety interception: check if any selected allergen or dietary item is in shop.blocked_dietary_ids
  const blockedHits = useMemo(() => {
    const selectedAll = new Set([...selectedAllergens, ...selectedDietary]);
    return shop.blocked_dietary_ids.filter((id) => selectedAll.has(id));
  }, [selectedAllergens, selectedDietary, shop.blocked_dietary_ids]);

  const isBlocked = blockedHits.length > 0;

  const jpMappedPreview = useMemo(
    () => mapIdsToJapanese([...selectedAllergens, ...selectedDietary]),
    [selectedAllergens, selectedDietary]
  );

  function toggleItem(
    list: string[],
    setList: React.Dispatch<React.SetStateAction<string[]>>,
    id: string
  ) {
    setList((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg(null);

    if (isBlocked) return;
    const mustAgree = activeRules.length > 0 ? acceptedRules : true;
    if (!guestName.trim() || !guestEmail.trim() || !mustAgree) {
      setErrorMsg(t.requiredError);
      return;
    }

    if (isDemoPreview) {
      setSubmitted(true);
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/reservations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          shopSlug: shop.slug,
          guestName: guestName.trim(),
          guestEmail: guestEmail.trim(),
          guestPhone: guestPhone.trim() || null,
          guestLang: lang,
          visitDate,
          visitTime,
          partySize,
          selectedAllergens,
          selectedDietary,
          acceptedHouseRules: true,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || "Failed to submit reservation.");
        return;
      }
      setSubmitted(true);
    } catch {
      setErrorMsg("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  if (submitted) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="max-w-lg w-full space-y-4">
          <div className="bg-white border border-[#E2DDD3] rounded-xl p-7 text-center shadow-sm">
            <CheckCircle2 className="w-12 h-12 text-[#2F6B48] mx-auto mb-3" />
            <h1 className="text-xl font-bold text-[#22201E] mb-2">{t.pendingTitle}</h1>
            <p className="text-sm text-[#6E685F] leading-relaxed mb-5">{t.pendingBody}</p>
            <div className="bg-[#F7F5F0] border border-[#E2DDD3] rounded-lg p-4 text-left text-xs space-y-1.5 mb-5">
              <div>
                <span className="text-[#6E685F]">Shop:</span> {shop.name_jp}
              </div>
              <div>
                <span className="text-[#6E685F]">Date:</span> {visitDate} {visitTime}
              </div>
              <div>
                <span className="text-[#6E685F]">Party:</span> {partySize} {t.guestsUnit}
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                setSubmitted(false);
                setSelectedAllergens([]);
                setSelectedDietary([]);
                setAcceptedRules(false);
              }}
              className="px-5 py-2.5 rounded-lg border border-[#22201E] text-sm font-medium hover:bg-[#F7F5F0] transition"
            >
              {t.backBtn}
            </button>
          </div>

          {/* Owner LINE preview card shown in demo mode so Japanese shop owners immediately grasp the value */}
          {isDemoPreview && (
            <div className="bg-[#849EBF] rounded-xl p-4 text-[#22201E] shadow-sm">
              <div className="flex items-center gap-1.5 text-white text-xs font-bold mb-2.5">
                <MessageCircle className="w-4 h-4" />
                <span>【店主様向けプレビュー】お店のLINEに届く日本語通知イメージ</span>
              </div>
              <div className="bg-white rounded-xl overflow-hidden shadow">
                <div className="p-4 space-y-1.5 text-xs">
                  <div className="font-bold text-sm text-[#22201E]">
                    新規予約リクエスト（{partySize}名）
                  </div>
                  <div className="text-[#6E685F]">店舗: {shop.name_jp}</div>
                  <div>
                    日時:{" "}
                    <strong>
                      {visitDate} {visitTime}
                    </strong>
                  </div>
                  <div>
                    お名前: {guestName} ({lang})
                  </div>
                  <div className="pt-1 border-t border-[#E2DDD3]">
                    <span className="text-[#9B2C2C] font-bold">アレルギー・禁忌（固定辞書変換）: </span>
                    <span className="font-medium">
                      {jpMappedPreview.length > 0 ? jpMappedPreview.join("、") : "なし"}
                    </span>
                  </div>
                  <div className="text-[11px] text-[#2F6B48] pt-0.5">
                    ✓ ハウスルール（{activeRules.map((r) => r.jpShort).join("・") || "標準"}）に事前同意済み
                  </div>
                </div>
                <div className="border-t border-[#E2DDD3] divide-y divide-[#E2DDD3] text-center text-xs font-bold">
                  <div className="py-2.5 text-[#2B6CB0]">承認して確定（外国語で自動返信）</div>
                  <div className="py-2.5 text-[#9B2C2C]">満席でお断り（外国語で自動お詫び）</div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pb-16">
      {/* Header */}
      <header className="sticky top-0 z-20 bg-white/95 backdrop-blur border-b border-[#E2DDD3]">
        <div className="max-w-3xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 border border-[#9B2C2C] text-[#9B2C2C] flex items-center justify-center font-bold text-sm">
              安
            </div>
            <div>
              <div className="text-sm font-bold text-[#22201E]">{shop.name_jp}</div>
              <div className="text-[11px] text-[#6E685F]">{t.subtitle}</div>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            <Globe className="w-4 h-4 text-[#6E685F]" />
            {LANG_OPTIONS.map((opt) => (
              <button
                key={opt.code}
                type="button"
                onClick={() => setLang(opt.code)}
                className={`px-2.5 py-1 rounded text-xs font-medium border transition ${
                  lang === opt.code
                    ? "bg-[#22201E] text-white border-[#22201E]"
                    : "bg-white text-[#22201E] border-[#D8D2C7] hover:bg-[#F7F5F0]"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 pt-6">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* 1. Guest Details */}
          <section className="bg-white border border-[#E2DDD3] rounded-xl p-5 sm:p-6 space-y-4">
            <h2 className="text-base font-bold text-[#22201E] border-b border-[#E2DDD3] pb-2">
              {t.guestInfoTitle}
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-[#6E685F] mb-1">
                  {t.nameLabel} *
                </label>
                <input
                  type="text"
                  required
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  placeholder={t.namePlaceholder}
                  className="w-full px-3 py-2 text-sm border border-[#D8D2C7] rounded-lg focus:outline-none focus:border-[#22201E]"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#6E685F] mb-1">
                  {t.emailLabel} *
                </label>
                <input
                  type="email"
                  required
                  value={guestEmail}
                  onChange={(e) => setGuestEmail(e.target.value)}
                  placeholder={t.emailPlaceholder}
                  className="w-full px-3 py-2 text-sm border border-[#D8D2C7] rounded-lg focus:outline-none focus:border-[#22201E]"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#6E685F] mb-1">
                  {t.phoneLabel}
                </label>
                <input
                  type="tel"
                  value={guestPhone}
                  onChange={(e) => setGuestPhone(e.target.value)}
                  placeholder={t.phonePlaceholder}
                  className="w-full px-3 py-2 text-sm border border-[#D8D2C7] rounded-lg focus:outline-none focus:border-[#22201E]"
                />
              </div>
              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="block text-xs font-medium text-[#6E685F] mb-1">
                    {t.dateLabel} *
                  </label>
                  <input
                    type="date"
                    required
                    value={visitDate}
                    onChange={(e) => setVisitDate(e.target.value)}
                    className="w-full px-2 py-2 text-xs border border-[#D8D2C7] rounded-lg focus:outline-none focus:border-[#22201E]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#6E685F] mb-1">
                    {t.timeLabel} *
                  </label>
                  <select
                    value={visitTime}
                    onChange={(e) => setVisitTime(e.target.value)}
                    className="w-full px-2 py-2 text-xs border border-[#D8D2C7] rounded-lg bg-white focus:outline-none focus:border-[#22201E]"
                  >
                    {shop.time_slots.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#6E685F] mb-1">
                    {t.partySizeLabel} *
                  </label>
                  <select
                    value={partySize}
                    onChange={(e) => setPartySize(Number(e.target.value))}
                    className="w-full px-2 py-2 text-xs border border-[#D8D2C7] rounded-lg bg-white focus:outline-none focus:border-[#22201E]"
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                      <option key={n} value={n}>
                        {n} {t.guestsUnit}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          </section>

          {/* 2. Allergies & Dietary Restrictions (Strict Dictionary) */}
          <section className="bg-white border border-[#E2DDD3] rounded-xl p-5 sm:p-6 space-y-5">
            <div className="flex items-center gap-2 border-b border-[#E2DDD3] pb-2">
              <UtensilsCrossed className="w-4 h-4 text-[#9B2C2C]" />
              <h2 className="text-base font-bold text-[#22201E]">{t.dietaryTitle}</h2>
            </div>

            {/* Statutory 8 */}
            <div>
              <div className="text-xs font-semibold text-[#6E685F] mb-2">
                {t.statutoryAllergens}
              </div>
              <div className="flex flex-wrap gap-2">
                {ALLERGEN_DICT.statutory.map((item) => {
                  const active = selectedAllergens.includes(item.id);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => toggleItem(selectedAllergens, setSelectedAllergens, item.id)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition ${
                        active
                          ? "bg-[#9B2C2C] text-white border-[#9B2C2C]"
                          : "bg-[#F7F5F0] text-[#22201E] border-[#D8D2C7] hover:border-[#22201E]"
                      }`}
                    >
                      {item[lang]}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Other Allergens */}
            <div>
              <div className="text-xs font-semibold text-[#6E685F] mb-2">
                {t.otherAllergens}
              </div>
              <div className="flex flex-wrap gap-2">
                {ALLERGEN_DICT.other.map((item) => {
                  const active = selectedAllergens.includes(item.id);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => toggleItem(selectedAllergens, setSelectedAllergens, item.id)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition ${
                        active
                          ? "bg-[#9B2C2C] text-white border-[#9B2C2C]"
                          : "bg-[#F7F5F0] text-[#22201E] border-[#D8D2C7] hover:border-[#22201E]"
                      }`}
                    >
                      {item[lang]}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Dietary / Religious */}
            <div>
              <div className="text-xs font-semibold text-[#6E685F] mb-2">
                {t.dietaryLifestyle}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {ALLERGEN_DICT.dietary.map((item) => {
                  const active = selectedDietary.includes(item.id);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => toggleItem(selectedDietary, setSelectedDietary, item.id)}
                      className={`px-3 py-2 rounded-lg text-xs font-medium border text-left transition ${
                        active
                          ? "bg-[#22201E] text-white border-[#22201E]"
                          : "bg-[#F7F5F0] text-[#22201E] border-[#D8D2C7] hover:border-[#22201E]"
                      }`}
                    >
                      {item[lang]}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Safety Interception Banner */}
            {isBlocked && (
              <div className="bg-[#FDF2F2] border border-[#9B2C2C] rounded-xl p-4 flex items-start gap-3">
                <ShieldAlert className="w-5 h-5 text-[#9B2C2C] shrink-0 mt-0.5" />
                <div>
                  <div className="text-sm font-bold text-[#9B2C2C] mb-1">{t.blockedTitle}</div>
                  <p className="text-xs text-[#22201E] leading-relaxed">{t.blockedBody}</p>
                </div>
              </div>
            )}
          </section>

          {/* 3. House Rules */}
          {activeRules.length > 0 && (
            <section className="bg-white border border-[#E2DDD3] rounded-xl p-5 sm:p-6 space-y-3">
              <h2 className="text-base font-bold text-[#22201E] border-b border-[#E2DDD3] pb-2">
                {t.houseRulesTitle}
              </h2>
              <ul className="space-y-2 text-xs text-[#22201E] list-disc pl-5">
                {activeRules.map((rule) => (
                  <li key={rule.id} className="leading-relaxed">
                    {rule[lang]}
                  </li>
                ))}
              </ul>
              <label className="flex items-center gap-2.5 pt-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={acceptedRules}
                  onChange={(e) => setAcceptedRules(e.target.checked)}
                  className="w-4 h-4 accent-[#9B2C2C]"
                />
                <span className="text-xs font-medium text-[#22201E]">{t.houseRulesAgree}</span>
              </label>
            </section>
          )}

          {errorMsg && (
            <div className="bg-[#FDF2F2] border border-[#9B2C2C] text-[#9B2C2C] rounded-lg px-4 py-2.5 text-xs flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={isBlocked || submitting}
            className={`w-full py-3.5 rounded-xl text-sm font-bold transition ${
              isBlocked
                ? "bg-[#D8D2C7] text-[#6E685F] cursor-not-allowed"
                : "bg-[#9B2C2C] text-white hover:bg-[#7F2222]"
            }`}
          >
            {submitting ? t.submittingBtn : t.submitBtn}
          </button>
        </form>
      </main>
    </div>
  );
}
