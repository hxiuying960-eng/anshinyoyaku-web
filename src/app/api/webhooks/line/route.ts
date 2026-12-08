import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import { getSupabaseAdmin, type ReservationRow, type ShopRow } from "@/lib/supabase";
import { verifyActionToken } from "@/lib/token";
import { getGuestDecisionEmail } from "@/lib/i18n";
import { sendEmail } from "@/lib/notifications";

function verifyLineSignature(rawBody: string, signature: string | null): boolean {
  const secret = process.env.LINE_CHANNEL_SECRET;
  if (!secret || !signature) return false;
  const hash = crypto.createHmac("sha256", secret).update(rawBody).digest("base64");
  const sigBuf = Buffer.from(signature);
  const hashBuf = Buffer.from(hash);
  if (sigBuf.length !== hashBuf.length) return false;
  return crypto.timingSafeEqual(sigBuf, hashBuf);
}

export async function POST(req: NextRequest) {
  const rawBody = await req.text();
  const signature = req.headers.get("x-line-signature");

  if (!verifyLineSignature(rawBody, signature)) {
    return NextResponse.json({ error: "Invalid LINE signature" }, { status: 401 });
  }

  const payload = JSON.parse(rawBody) as {
    events?: Array<{
      type: string;
      postback?: { data?: string };
    }>;
  };

  const events = payload.events || [];
  const supabase = getSupabaseAdmin();

  for (const ev of events) {
    if (ev.type !== "postback" || !ev.postback?.data) continue;

    const params = new URLSearchParams(ev.postback.data);
    const action = params.get("action");
    const token = params.get("token");

    if (!token || (action !== "approve" && action !== "decline")) continue;

    const verified = verifyActionToken(token);
    if (!verified.valid || !verified.reservationId) continue;

    const newStatus = action === "approve" ? "approved" : "declined";

    const { data: reservation, error: fetchErr } = await supabase
      .from("reservations")
      .select("*")
      .eq("id", verified.reservationId)
      .eq("action_token", token)
      .single();

    if (fetchErr || !reservation) continue;
    const resRow = reservation as ReservationRow;

    if (resRow.status !== "pending") {
      continue;
    }

    await supabase
      .from("reservations")
      .update({ status: newStatus, updated_at: new Date().toISOString() })
      .eq("id", resRow.id);

    const { data: shop } = await supabase
      .from("shops")
      .select("name_jp")
      .eq("id", resRow.shop_id)
      .single();

    const shopName = (shop as Pick<ShopRow, "name_jp"> | null)?.name_jp || "Restaurant";

    const emailContent = getGuestDecisionEmail(resRow.guest_lang, newStatus, {
      shopName,
      guestName: resRow.guest_name,
      visitDate: resRow.visit_date,
      visitTime: resRow.visit_time,
      partySize: resRow.party_size,
    });

    await sendEmail({
      to: resRow.guest_email,
      subject: emailContent.subject,
      html: emailContent.html,
    });
  }

  return NextResponse.json({ ok: true });
}
