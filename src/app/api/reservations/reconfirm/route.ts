import { NextRequest, NextResponse } from "next/server";
import { getSupabaseAdmin } from "@/lib/supabase";
import { verifyActionToken } from "@/lib/token";

export async function GET(req: NextRequest) {
  const token = req.nextUrl.searchParams.get("token");
  if (!token) {
    return new NextResponse("Missing token", { status: 400 });
  }

  const verified = verifyActionToken(token);
  if (!verified.valid || !verified.reservationId) {
    return new NextResponse("Invalid token", { status: 400 });
  }

  const supabase = getSupabaseAdmin();
  const { error } = await supabase
    .from("reservations")
    .update({ reconfirmed_at: new Date().toISOString() })
    .eq("id", verified.reservationId)
    .eq("action_token", token);

  if (error) {
    return new NextResponse("Failed to confirm", { status: 500 });
  }

  return new NextResponse(
    `<!DOCTYPE html>
    <html lang="en">
      <head><meta charset="utf-8" /><title>Confirmed</title></head>
      <body style="font-family:sans-serif;background:#F7F5F0;color:#22201E;display:flex;align-items:center;justify-content:center;min-height:100vh;margin:0;">
        <div style="background:#fff;border:1px solid #E2DDD3;border-radius:12px;padding:32px;max-width:420px;text-align:center;">
          <h1 style="color:#9B2C2C;font-size:20px;margin:0 0 12px;">Thank You! / 感謝確認</h1>
          <p style="font-size:14px;color:#6E685F;line-height:1.6;">Your arrival for tonight's reservation has been confirmed. We look forward to seeing you!</p>
        </div>
      </body>
    </html>`,
    { status: 200, headers: { "Content-Type": "text/html; charset=utf-8" } }
  );
}
