import { Resend } from "resend";

function getResend(): Resend | null {
  const key = process.env.RESEND_API_KEY;
  if (!key) return null;
  return new Resend(key);
}

export async function sendEmail(params: {
  to: string;
  subject: string;
  html: string;
}): Promise<{ ok: boolean; skipped?: boolean; error?: string }> {
  const resend = getResend();
  if (!resend) {
    console.warn("[Resend] RESEND_API_KEY not set, skipping email:", params.subject);
    return { ok: true, skipped: true };
  }

  const from = process.env.RESEND_FROM_EMAIL || "AnshinYoyaku <onboarding@resend.dev>";
  const { error } = await resend.emails.send({
    from,
    to: params.to,
    subject: params.subject,
    html: params.html,
  });

  if (error) {
    console.error("[Resend] send error:", error);
    return { ok: false, error: error.message };
  }
  return { ok: true };
}

export async function sendLineApprovalRequest(params: {
  lineUserId: string;
  shopNameJp: string;
  guestName: string;
  guestLang: string;
  visitDate: string;
  visitTime: string;
  partySize: number;
  jpRestrictions: string[];
  actionToken: string;
}): Promise<{ ok: boolean; skipped?: boolean; error?: string }> {
  const token = process.env.LINE_CHANNEL_ACCESS_TOKEN;
  if (!token || !params.lineUserId || params.lineUserId.startsWith("Uxxxx")) {
    console.warn("[LINE] LINE_CHANNEL_ACCESS_TOKEN or lineUserId not configured, skipping push.");
    return { ok: true, skipped: true };
  }

  const restrictionText =
    params.jpRestrictions.length > 0 ? params.jpRestrictions.join("、") : "なし";

  const body = {
    to: params.lineUserId,
    messages: [
      {
        type: "template",
        altText: `【新規予約リクエスト】${params.visitDate} ${params.visitTime} (${params.partySize}名) ${params.guestName}`,
        template: {
          type: "buttons",
          title: `新規予約リクエスト（${params.partySize}名）`,
          text: [
            `店舗: ${params.shopNameJp}`,
            `日時: ${params.visitDate} ${params.visitTime}`,
            `お名前: ${params.guestName} (${params.guestLang})`,
            `アレルギー/禁忌: ${restrictionText}`,
          ]
            .join("\n")
            .slice(0, 160),
          actions: [
            {
              type: "postback",
              label: "承認して確定",
              data: `action=approve&token=${params.actionToken}`,
              displayText: "承認して確定しました",
            },
            {
              type: "postback",
              label: "満席でお断り",
              data: `action=decline&token=${params.actionToken}`,
              displayText: "満席でお断りしました",
            },
          ],
        },
      },
    ],
  };

  const res = await fetch("https://api.line.me/v2/bot/message/push", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    const text = await res.text();
    console.error("[LINE] push error:", res.status, text);
    return { ok: false, error: `LINE API ${res.status}` };
  }

  return { ok: true };
}
