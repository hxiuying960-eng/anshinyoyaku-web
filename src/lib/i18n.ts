import type { SupportedLang } from "./dictionary";

export interface UiCopy {
  langName: string;
  subtitle: string;
  guestInfoTitle: string;
  nameLabel: string;
  namePlaceholder: string;
  emailLabel: string;
  emailPlaceholder: string;
  phoneLabel: string;
  phonePlaceholder: string;
  dateLabel: string;
  timeLabel: string;
  partySizeLabel: string;
  guestsUnit: string;
  dietaryTitle: string;
  statutoryAllergens: string;
  otherAllergens: string;
  dietaryLifestyle: string;
  blockedTitle: string;
  blockedBody: string;
  houseRulesTitle: string;
  houseRulesAgree: string;
  submitBtn: string;
  submittingBtn: string;
  pendingTitle: string;
  pendingBody: string;
  backBtn: string;
  requiredError: string;
}

export const UI_COPY: Record<SupportedLang, UiCopy> = {
  en: {
    langName: "English",
    subtitle: "Request-Based Reservation & Dietary Pre-Check",
    guestInfoTitle: "1. Guest Details",
    nameLabel: "Full Name",
    namePlaceholder: "e.g. Alex Chen",
    emailLabel: "Email (for confirmation)",
    emailPlaceholder: "alex@example.com",
    phoneLabel: "Phone / WhatsApp (Optional)",
    phonePlaceholder: "+1 555-0199",
    dateLabel: "Visit Date",
    timeLabel: "Preferred Time",
    partySizeLabel: "Party Size",
    guestsUnit: "guests",
    dietaryTitle: "2. Allergies & Dietary Restrictions",
    statutoryAllergens: "Japan Statutory 8 Allergens",
    otherAllergens: "Other Allergens & Preferences",
    dietaryLifestyle: "Dietary & Religious Requirements",
    blockedTitle: "We Sincerely Apologize",
    blockedBody:
      "Because our traditional Japanese broth (dashi) and sauces contain fish/soy/mirin, we are unable to safely accommodate the selected dietary restriction(s). To ensure your safety and dining experience, we cannot accept this reservation.",
    houseRulesTitle: "3. House Rules (Please Confirm)",
    houseRulesAgree: "I understand and agree to the house rules above.",
    submitBtn: "Request Reservation",
    submittingBtn: "Sending Request...",
    pendingTitle: "Reservation Request Received",
    pendingBody:
      "Your request has been sent to the restaurant owner. You will receive an email confirmation once the owner approves your table.",
    backBtn: "Make Another Request",
    requiredError: "Please complete all required fields and agree to the house rules.",
  },
  "zh-TW": {
    langName: "繁體中文",
    subtitle: "申請制預約與飲食禁忌事前確認",
    guestInfoTitle: "1. 預約人資訊",
    nameLabel: "姓名",
    namePlaceholder: "例如：陳小明",
    emailLabel: "電子郵件（接收確認信）",
    emailPlaceholder: "name@example.com",
    phoneLabel: "聯絡電話（選填）",
    phonePlaceholder: "+886 912-345-678",
    dateLabel: "用餐日期",
    timeLabel: "希望時段",
    partySizeLabel: "用餐人數",
    guestsUnit: "位",
    dietaryTitle: "2. 過敏原與飲食禁忌",
    statutoryAllergens: "日本法定 8 大過敏原",
    otherAllergens: "其他過敏原與忌口",
    dietaryLifestyle: "素食與宗教飲食需求",
    blockedTitle: "非常抱歉，無法為您安排",
    blockedBody:
      "由於本店傳統高湯（柴魚／昆布）及醬汁製作過程無法完全避免相關成分，為確保您的飲食安全，恕無法接待您勾選的飲食需求，敬請見諒。",
    houseRulesTitle: "3. 店內用餐須知（請確認）",
    houseRulesAgree: "我已閱讀並同意以上店內用餐須知。",
    submitBtn: "送出預約申請",
    submittingBtn: "正在送出申請...",
    pendingTitle: "已收到您的預約申請",
    pendingBody:
      "您的預約申請已傳送給店主審核。店主確認座位後，系統將寄送正式確認信至您的電子郵件。",
    backBtn: "返回預約頁面",
    requiredError: "請填寫所有必填欄位並勾選同意店內用餐須知。",
  },
  "zh-CN": {
    langName: "简体中文",
    subtitle: "申请制预约与饮食禁忌事前确认",
    guestInfoTitle: "1. 预约人信息",
    nameLabel: "姓名",
    namePlaceholder: "例如：张伟",
    emailLabel: "电子邮箱（接收确认信）",
    emailPlaceholder: "name@example.com",
    phoneLabel: "联系电话（选填）",
    phonePlaceholder: "+86 138-0000-0000",
    dateLabel: "用餐日期",
    timeLabel: "希望时段",
    partySizeLabel: "用餐人数",
    guestsUnit: "位",
    dietaryTitle: "2. 过敏原与饮食禁忌",
    statutoryAllergens: "日本法定 8 大过敏原",
    otherAllergens: "其他过敏原与忌口",
    dietaryLifestyle: "素食与宗教饮食需求",
    blockedTitle: "非常抱歉，暂无法接待",
    blockedBody:
      "由于本店传统高汤（柴鱼／昆布）及酱汁制作工艺所限，无法完全避免相关成分。为确保您的饮食安全，暂无法承接您所选的饮食需求，敬请谅解。",
    houseRulesTitle: "3. 店内用餐须知（请确认）",
    houseRulesAgree: "我已阅读并同意以上店内用餐须知。",
    submitBtn: "提交预约申请",
    submittingBtn: "正在提交申请...",
    pendingTitle: "已收到您的预约申请",
    pendingBody:
      "您的预约申请已发送给店主审核。店主确认座位后，系统将发送正式确认邮件至您的邮箱。",
    backBtn: "返回预约页面",
    requiredError: "请填写所有必填项并勾选同意店内用餐须知。",
  },
  ko: {
    langName: "한국어",
    subtitle: "승인제 예약 및 알레르기·식이제한 사전 확인",
    guestInfoTitle: "1. 예약자 정보",
    nameLabel: "성함",
    namePlaceholder: "예: 김민수",
    emailLabel: "이메일 (예약 확정 안내용)",
    emailPlaceholder: "minsu@example.com",
    phoneLabel: "연락처 (선택)",
    phonePlaceholder: "+82 10-1234-5678",
    dateLabel: "방문 날짜",
    timeLabel: "희망 시간",
    partySizeLabel: "방문 인원",
    guestsUnit: "명",
    dietaryTitle: "2. 알레르기 및 식이제한",
    statutoryAllergens: "일본 법정 8대 알레르기",
    otherAllergens: "기타 알레르기 및 비선호 식재료",
    dietaryLifestyle: "채식 및 종교적 식이제한",
    blockedTitle: "대단히 죄송합니다",
    blockedBody:
      "저희 매장의 육수(다시) 및 소스 조리 특성상 선택하신 식이제한에 안전하게 대응하기 어렵습니다. 고객님의 안전을 위해 해당 예약은 진행할 수 없는 점 양해 부탁드립니다.",
    houseRulesTitle: "3. 매장 이용 안내 (필수 확인)",
    houseRulesAgree: "위 매장 이용 안내를 확인하였으며 이에 동의합니다.",
    submitBtn: "예약 신청하기",
    submittingBtn: "신청 전송 중...",
    pendingTitle: "예약 신청이 접수되었습니다",
    pendingBody:
      "예약 신청 내용이 매장 점주에게 전달되었습니다. 점주 승인 후 입력하신 이메일로 확정 안내가 발송됩니다.",
    backBtn: "예약 화면으로 돌아가기",
    requiredError: "필수 항목을 모두 입력하고 매장 이용 안내에 동의해 주세요.",
  },
};

export function getGuestDecisionEmail(
  lang: SupportedLang,
  status: "approved" | "declined",
  params: { shopName: string; guestName: string; visitDate: string; visitTime: string; partySize: number }
): { subject: string; html: string } {
  const { shopName, guestName, visitDate, visitTime, partySize } = params;
  if (status === "approved") {
    const map: Record<SupportedLang, { subject: string; title: string; body: string }> = {
      en: {
        subject: `[Confirmed] Your reservation at ${shopName}`,
        title: "Reservation Confirmed",
        body: `Dear ${guestName}, your table for ${partySize} on ${visitDate} at ${visitTime} has been approved by ${shopName}. We look forward to welcoming you.`,
      },
      "zh-TW": {
        subject: `【預約確認】${shopName} 已確認您的訂位`,
        title: "預約已確認",
        body: `${guestName} 您好，${shopName} 已核准您於 ${visitDate} ${visitTime}（${partySize} 位）的預約。期待您的光臨！`,
      },
      "zh-CN": {
        subject: `【预约确认】${shopName} 已确认您的订位`,
        title: "预约已确认",
        body: `${guestName} 您好，${shopName} 已批准您于 ${visitDate} ${visitTime}（${partySize} 位）的预约。期待您的光临！`,
      },
      ko: {
        subject: `[예약 확정] ${shopName} 예약이 확정되었습니다`,
        title: "예약이 확정되었습니다",
        body: `${guestName}님 안녕하세요. ${shopName}의 ${visitDate} ${visitTime} (${partySize}명) 예약이 확정되었습니다. 방문을 기다리겠습니다.`,
      },
    };
    const c = map[lang];
    return {
      subject: c.subject,
      html: `<div style="font-family:sans-serif;max-width:560px;margin:0 auto;padding:24px;border:1px solid #e2ddd3;background:#ffffff;color:#22201e;">
        <h2 style="margin:0 0 12px;color:#9B2C2C;">${c.title}</h2>
        <p style="line-height:1.6;">${c.body}</p>
        <hr style="border:none;border-top:1px solid #e2ddd3;margin:20px 0;" />
        <p style="font-size:12px;color:#6e685f;">${shopName} — AnshinYoyaku</p>
      </div>`,
    };
  }

  const map: Record<SupportedLang, { subject: string; title: string; body: string }> = {
    en: {
      subject: `[Update] Your reservation request at ${shopName}`,
      title: "Unable to Accommodate",
      body: `Dear ${guestName}, thank you for your request for ${visitDate} at ${visitTime} (${partySize} guests). Unfortunately, ${shopName} is fully booked at that time. We hope to welcome you on another occasion.`,
    },
    "zh-TW": {
      subject: `【預約通知】${shopName} 座位已滿致歉`,
      title: "非常抱歉，該時段已客滿",
      body: `${guestName} 您好，感謝您申請 ${visitDate} ${visitTime}（${partySize} 位）的訂位。很抱歉該時段目前已客滿，期待未來有機會為您服務。`,
    },
    "zh-CN": {
      subject: `【预约通知】${shopName} 座位已满致歉`,
      title: "非常抱歉，该时段已客满",
      body: `${guestName} 您好，感谢您申请 ${visitDate} ${visitTime}（${partySize} 位）的订位。很抱歉该时段目前已客满，期待下次为您服务。`,
    },
    ko: {
      subject: `[예약 안내] ${shopName} 만석 안내`,
      title: "죄송합니다. 해당 시간은 만석입니다",
      body: `${guestName}님 안녕하세요. ${visitDate} ${visitTime} (${partySize}명) 예약 신청에 감사드립니다. 아쉽게도 해당 시간은 만석으로 예약이 어렵습니다. 다음 기회에 모실 수 있기를 바랍니다.`,
    },
  };
  const c = map[lang];
  return {
    subject: c.subject,
    html: `<div style="font-family:sans-serif;max-width:560px;margin:0 auto;padding:24px;border:1px solid #e2ddd3;background:#ffffff;color:#22201e;">
      <h2 style="margin:0 0 12px;color:#22201E;">${c.title}</h2>
      <p style="line-height:1.6;">${c.body}</p>
      <hr style="border:none;border-top:1px solid #e2ddd3;margin:20px 0;" />
      <p style="font-size:12px;color:#6e685f;">${shopName} — AnshinYoyaku</p>
    </div>`,
  };
}

export function getTodayReminderEmail(
  lang: SupportedLang,
  params: {
    shopName: string;
    guestName: string;
    visitDate: string;
    visitTime: string;
    partySize: number;
    reconfirmUrl: string;
  }
): { subject: string; html: string } {
  const { shopName, guestName, visitDate, visitTime, partySize, reconfirmUrl } = params;
  const map: Record<
    SupportedLang,
    { subject: string; title: string; body: string; btn: string }
  > = {
    en: {
      subject: `[Today's Reservation] Please confirm your visit to ${shopName}`,
      title: "See You Today!",
      body: `Dear ${guestName}, this is a friendly reminder for your reservation today (${visitDate}) at ${visitTime} for ${partySize} guests at ${shopName}. Please tap the button below to confirm you will arrive on time.`,
      btn: "I Will Arrive on Time Tonight",
    },
    "zh-TW": {
      subject: `【今日預約提醒】請確認今晚準時前往 ${shopName}`,
      title: "今日預約提醒",
      body: `${guestName} 您好，提醒您今日（${visitDate}）${visitTime} 於 ${shopName} 有 ${partySize} 位訂位。請點擊下方按鈕確認今晚準時到店：`,
      btn: "今晚準時到店",
    },
    "zh-CN": {
      subject: `【今日预约提醒】请确认今晚准时前往 ${shopName}`,
      title: "今日预约提醒",
      body: `${guestName} 您好，提醒您今日（${visitDate}）${visitTime} 于 ${shopName} 有 ${partySize} 位订位。请点击下方按钮确认今晚准时到店：`,
      btn: "今晚准时到店",
    },
    ko: {
      subject: `[오늘의 예약 안내] ${shopName} 방문을 확인해 주세요`,
      title: "오늘 예약 리마인더",
      body: `${guestName}님 안녕하세요. 오늘(${visitDate}) ${visitTime}, ${shopName}에 ${partySize}명 예약이 있습니다. 아래 버튼을 눌러 정시 방문을 확인해 주세요.`,
      btn: "오늘 정시에 방문하겠습니다",
    },
  };
  const c = map[lang];
  return {
    subject: c.subject,
    html: `<div style="font-family:sans-serif;max-width:560px;margin:0 auto;padding:24px;border:1px solid #e2ddd3;background:#ffffff;color:#22201e;">
      <h2 style="margin:0 0 12px;color:#9B2C2C;">${c.title}</h2>
      <p style="line-height:1.6;">${c.body}</p>
      <div style="margin:24px 0;">
        <a href="${reconfirmUrl}" style="display:inline-block;padding:12px 24px;background:#9B2C2C;color:#ffffff;text-decoration:none;border-radius:6px;font-weight:bold;">${c.btn}</a>
      </div>
      <p style="font-size:12px;color:#6e685f;">${shopName} — AnshinYoyaku</p>
    </div>`,
  };
}
