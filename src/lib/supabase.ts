import { createClient } from "@supabase/supabase-js";

export interface ShopRow {
  id: string;
  slug: string;
  name_jp: string;
  owner_email: string;
  line_user_id: string;
  blocked_dietary_ids: string[];
  active_house_rule_ids: string[];
  time_slots: string[];
}

export interface ReservationRow {
  id: string;
  shop_id: string;
  status: "pending" | "approved" | "declined";
  guest_name: string;
  guest_email: string;
  guest_phone: string | null;
  guest_lang: "ko" | "zh-TW" | "en" | "zh-CN";
  visit_date: string;
  visit_time: string;
  party_size: number;
  selected_allergens: string[];
  selected_dietary: string[];
  accepted_house_rules: boolean;
  action_token: string;
  reconfirmed_at: string | null;
  reminded_at: string | null;
  created_at: string;
  updated_at: string;
}

export function getSupabaseAdmin() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) {
    throw new Error("Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY");
  }
  return createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

export async function getShopBySlug(slug: string): Promise<ShopRow | null> {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.SUPABASE_SERVICE_ROLE_KEY) {
    // Fallback demo shop when Supabase env is not yet configured locally
    if (slug === "enishi-gion") {
      return {
        id: "00000000-0000-0000-0000-000000000001",
        slug: "enishi-gion",
        name_jp: "炭火焼鳥 縁（ENISHI）京都・祇園",
        owner_email: "owner@example.com",
        line_user_id: "Uxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
        blocked_dietary_ids: ["vegan", "halal", "gluten_free", "veg_nodashi"],
        active_house_rule_ids: ["otoshi", "one_drink", "cash_only", "two_hours"],
        time_slots: ["17:30", "18:00", "18:30", "19:00", "19:30", "20:00", "20:30", "21:00"],
      };
    }
    return null;
  }

  const supabase = getSupabaseAdmin();
  const { data, error } = await supabase
    .from("shops")
    .select("*")
    .eq("slug", slug)
    .single();

  if (error || !data) return null;
  return data as ShopRow;
}
