import { NextRequest, NextResponse } from "next/server";
import { getSupabaseAdmin, type ReservationRow, type ShopRow } from "@/lib/supabase";
import { getTodayReminderEmail } from "@/lib/i18n";
import { sendEmail } from "@/lib/notifications";

function getTodayInTokyo(): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Tokyo",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}

export async function GET(req: NextRequest) {
  const authHeader = req.headers.get("authorization");
  const cronSecret = process.env.CRON_SECRET;
  if (cronSecret && authHeader !== `Bearer ${cronSecret}`) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const todayTokyo = getTodayInTokyo();
  const supabase = getSupabaseAdmin();
  const appUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

  const { data: reservations, error } = await supabase
    .from("reservations")
    .select("*")
    .eq("status", "approved")
    .eq("visit_date", todayTokyo)
    .is("reminded_at", null);

  if (error) {
    console.error("[Cron remind-today] query error:", error);
    return NextResponse.json({ error: "Database query failed" }, { status: 500 });
  }

  const rows = (reservations || []) as ReservationRow[];
  let sentCount = 0;

  for (const row of rows) {
    const { data: shop } = await supabase
      .from("shops")
      .select("name_jp")
      .eq("id", row.shop_id)
      .single();

    const shopName = (shop as Pick<ShopRow, "name_jp"> | null)?.name_jp || "Restaurant";
    const reconfirmUrl = `${appUrl}/api/reservations/reconfirm?token=${encodeURIComponent(
      row.action_token
    )}`;

    const emailContent = getTodayReminderEmail(row.guest_lang, {
      shopName,
      guestName: row.guest_name,
      visitDate: row.visit_date,
      visitTime: row.visit_time,
      partySize: row.party_size,
      reconfirmUrl,
    });

    const result = await sendEmail({
      to: row.guest_email,
      subject: emailContent.subject,
      html: emailContent.html,
    });

    if (result.ok) {
      await supabase
        .from("reservations")
        .update({ reminded_at: new Date().toISOString() })
        .eq("id", row.id);
      sentCount += 1;
    }
  }

  return NextResponse.json({ ok: true, date: todayTokyo, sentCount });
}
