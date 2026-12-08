import { notFound } from "next/navigation";
import { getShopBySlug } from "@/lib/supabase";
import PrintableTableCard from "@/components/PrintableTableCard";

export const dynamic = "force-dynamic";

export default async function ShopCardPage({
  params,
}: {
  params: Promise<{ shopSlug: string }>;
}) {
  const { shopSlug } = await params;
  const shop = await getShopBySlug(shopSlug);

  if (!shop) {
    notFound();
  }

  return (
    <PrintableTableCard
      initialName={shop.name_jp}
      initialRules={shop.active_house_rule_ids}
      initialBlock={shop.blocked_dietary_ids}
      initialSlug={shop.slug}
    />
  );
}
