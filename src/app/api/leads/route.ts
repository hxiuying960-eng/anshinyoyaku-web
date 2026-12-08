import { NextRequest, NextResponse } from "next/server";
import { getSupabaseAdmin } from "@/lib/supabase";
import { sendEmail } from "@/lib/notifications";

interface LeadBody {
  planCode: "light_9800" | "standard_19800" | "inbound_29800" | "free_consult";
  shopName: string;
  industry: string;
  contactEmail: string;
  snsOrLine?: string;
  hoursAndMap?: string;
  menuButtons?: string[];
  themePreference?: string;
  notes?: string;
}

const PLAN_LABELS: Record<LeadBody["planCode"], string> = {
  light_9800: "ライトプラン（モニター価格 9,800円）",
  standard_19800: "スタンダードプラン（モニター価格 19,800円）",
  inbound_29800: "インバウンド完全対応プラン（モニター価格 29,800円＋安心予約連携）",
  free_consult: "無料相談・店名入り4言語案内シート希望（0円）",
};

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as LeadBody;
    const {
      planCode,
      shopName,
      industry,
      contactEmail,
      snsOrLine = "",
      hoursAndMap = "",
      menuButtons = [],
      themePreference = "",
      notes = "",
    } = body;

    if (!planCode || !shopName?.trim() || !contactEmail?.trim()) {
      return NextResponse.json({ error: "必須項目を入力してください" }, { status: 400 });
    }

    // 1. Save to Supabase if configured (non-blocking fallback so leads never fail before DB setup)
    if (process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY) {
      try {
        const supabase = getSupabaseAdmin();
        await supabase.from("service_leads").insert({
          plan_code: planCode,
          shop_name: shopName.trim(),
          industry: industry || "飲食店",
          contact_email: contactEmail.trim(),
          sns_or_line: snsOrLine.trim() || null,
          hours_and_map: hoursAndMap.trim() || null,
          menu_buttons: menuButtons,
          theme_preference: themePreference || null,
          notes: notes.trim() || null,
        });
      } catch (dbErr) {
        console.error("[POST /api/leads] Supabase insert warning:", dbErr);
      }
    }

    const planName = PLAN_LABELS[planCode] || planCode;
    const adminEmail = process.env.LEAD_NOTIFY_EMAIL || "hxiuying960@gmail.com";

    // 2. Send alert email to operator + auto-reply in polite Japanese to shop owner
    await Promise.allSettled([
      sendEmail({
        to: adminEmail,
        subject: `【新規受注/相談】${shopName}様（${planName}）`,
        html: `<div style="font-family:sans-serif;max-width:600px;padding:20px;border:1px solid #ddd;">
          <h2 style="color:#9B2C2C;margin-top:0;">新規お申し込みが届きました</h2>
          <p><strong>希望プラン:</strong> ${planName}</p>
          <p><strong>店舗名・業種:</strong> ${shopName}（${industry}）</p>
          <p><strong>メール:</strong> ${contactEmail}</p>
          <p><strong>Instagram / LINE:</strong> ${snsOrLine || "未記入"}</p>
          <p><strong>営業時間・Googleマップ:</strong> ${hoursAndMap || "未記入"}</p>
          <p><strong>希望6分割メニュー:</strong> ${menuButtons.join(" / ")}</p>
          <p><strong>希望カラー・雰囲気:</strong> ${themePreference}</p>
          <p><strong>備考:</strong> ${notes || "なし"}</p>
          <hr />
          <p style="font-size:12px;color:#666;">/studio を開いて3分でリッチメニューPNG(2500x1686)と敬語テンプレを生成できます。</p>
        </div>`,
      }),
      sendEmail({
        to: contactEmail.trim(),
        subject: `【お申し込み受付完了】LINE公式アカウント構築・安心予約（${shopName}様）`,
        html: `<div style="font-family:'Noto Sans JP',sans-serif;max-width:560px;margin:0 auto;padding:24px;border:1px solid #e2ddd3;background:#ffffff;color:#22201e;">
          <h2 style="color:#9B2C2C;font-size:18px;margin-top:0;">${shopName} 様、お申し込みありがとうございます</h2>
          <p style="font-size:14px;line-height:1.7;">
            以下の内容でお申し込み（または無料相談）を受け付けいたしました。<br/>
            担当者より<strong>24時間以内</strong>にメール（またはご指定のSNS）にてご連絡いたします。
          </p>
          <div style="background:#f7f5f0;padding:14px;border-radius:8px;font-size:13px;line-height:1.7;margin:16px 0;">
            <div><strong>ご希望プラン：</strong>${planName}</div>
            <div><strong>業種：</strong>${industry}</div>
            <div><strong>6分割メニュー項目：</strong>${menuButtons.join("・")}</div>
          </div>
          <p style="font-size:13px;line-height:1.7;">
            <strong>【次のステップ】</strong><br/>
            料金表・メニューのスマホ写真（1〜2枚）と店内のお写真がお手元にございましたら、本メールへのご返信に添付してお送りいただけますと、最短48時間でのスピード納品が可能です。
          </p>
        </div>`,
      }),
    ]);

    const checkoutUrls: Partial<Record<LeadBody["planCode"], string | undefined>> = {
      light_9800: process.env.NEXT_PUBLIC_STRIPE_LINK_LIGHT,
      standard_19800: process.env.NEXT_PUBLIC_STRIPE_LINK_STANDARD,
      inbound_29800: process.env.NEXT_PUBLIC_STRIPE_LINK_INBOUND,
    };

    return NextResponse.json({
      ok: true,
      checkoutUrl: checkoutUrls[planCode] || null,
    });
  } catch (err) {
    console.error("[POST /api/leads] error:", err);
    return NextResponse.json({ error: "送信中にエラーが発生しました" }, { status: 500 });
  }
}
