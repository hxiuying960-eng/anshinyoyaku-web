import { NextRequest, NextResponse } from "next/server";
import { randomUUID } from "crypto";
import { getShopBySlug, getSupabaseAdmin } from "@/lib/supabase";
import { mapIdsToJapanese, type SupportedLang } from "@/lib/dictionary";
import { generateActionToken } from "@/lib/token";
import { sendEmail, sendLineApprovalRequest } from "@/lib/notifications";

interface CreateReservationBody {
  shopSlug: string;
  guestName: string;
  guestEmail: string;
  guestPhone?: string | null;
  guestLang: SupportedLang;
  visitDate: string;
  visitTime: string;
  partySize: number;
  selectedAllergens?: string[];
  selectedDietary?: string[];
  acceptedHouseRules: boolean;
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as CreateReservationBody;
    const {
      shopSlug,
      guestName,
      guestEmail,
      guestPhone = null,
      guestLang,
      visitDate,
      visitTime,
      partySize,
      selectedAllergens = [],
      selectedDietary = [],
      acceptedHouseRules,
    } = body;

    if (!shopSlug || !guestName || !guestEmail || !visitDate || !visitTime || !acceptedHouseRules) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const shop = await getShopBySlug(shopSlug);
    if (!shop) {
      return NextResponse.json({ error: "Shop not found" }, { status: 404 });
    }

    // Server-side safety interception
    const allSelected = [...selectedAllergens, ...selectedDietary];
    const hasBlocked = allSelected.some((id) => shop.blocked_dietary_ids.includes(id));
    if (hasBlocked) {
      return NextResponse.json(
        { error: "Selected dietary restriction cannot be accommodated." },
        { status: 422 }
      );
    }

    const reservationId = randomUUID();
    const actionToken = generateActionToken(reservationId);

    const supabase = getSupabaseAdmin();
    const { error: insertError } = await supabase.from("reservations").insert({
      id: reservationId,
      shop_id: shop.id,
      status: "pending",
      guest_name: guestName,
      guest_email: guestEmail,
      guest_phone: guestPhone,
      guest_lang: guestLang,
      visit_date: visitDate,
      visit_time: visitTime,
      party_size: Number(partySize),
      selected_allergens: selectedAllergens,
      selected_dietary: selectedDietary,
      accepted_house_rules: true,
      action_token: actionToken,
    });

    if (insertError) {
      console.error("[Supabase] insert reservation error:", insertError);
      return NextResponse.json({ error: "Failed to save reservation" }, { status: 500 });
    }

    // Strict dictionary mapping to Japanese (0 AI translation)
    const jpRestrictions = mapIdsToJapanese(allSelected);

    // Notify owner via LINE Messaging API & Resend (Japanese)
    await Promise.allSettled([
      sendLineApprovalRequest({
        lineUserId: shop.line_user_id,
        shopNameJp: shop.name_jp,
        guestName,
        guestLang,
        visitDate,
        visitTime,
        partySize: Number(partySize),
        jpRestrictions,
        actionToken,
      }),
      sendEmail({
        to: shop.owner_email,
        subject: `【新規予約リクエスト】${visitDate} ${visitTime} (${partySize}名) ${guestName}様`,
        html: `<div style="font-family:'Noto Sans JP',sans-serif;max-width:560px;margin:0 auto;padding:24px;border:1px solid #e2ddd3;background:#ffffff;color:#22201e;">
          <h2 style="margin:0 0 12px;color:#9B2C2C;">新規予約リクエスト（承認待ち）</h2>
          <p>店舗：${shop.name_jp}</p>
          <table style="width:100%;border-collapse:collapse;margin:16px 0;font-size:14px;">
            <tr><td style="padding:6px 0;color:#6e685f;">ご来店日時</td><td><strong>${visitDate} ${visitTime}</strong></td></tr>
            <tr><td style="padding:6px 0;color:#6e685f;">人数</td><td><strong>${partySize}名</strong></td></tr>
            <tr><td style="padding:6px 0;color:#6e685f;">お名前</td><td>${guestName}（言語: ${guestLang}）</td></tr>
            <tr><td style="padding:6px 0;color:#6e685f;">アレルギー・禁忌</td><td>${
              jpRestrictions.length > 0 ? jpRestrictions.join("、") : "なし"
            }</td></tr>
          </table>
          <p style="font-size:12px;color:#6e685f;">LINEの通知メッセージから「承認して確定」または「満席でお断り」をタップしてください。</p>
        </div>`,
      }),
    ]);

    return NextResponse.json({ ok: true, reservationId }, { status: 201 });
  } catch (err) {
    console.error("[POST /api/reservations] error:", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
