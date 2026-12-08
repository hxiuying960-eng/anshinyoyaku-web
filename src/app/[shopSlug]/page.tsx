import { notFound } from "next/navigation";
import { getShopBySlug } from "@/lib/supabase";
import BookingClient from "@/components/BookingClient";

export const dynamic = "force-dynamic";

export default async function ShopBookingPage({
  params,
}: {
  params: Promise<{ shopSlug: string }>;
}) {
  const { shopSlug } = await params;
  const shop = await getShopBySlug(shopSlug);

  if (!shop) {
    notFound();
  }

  return <BookingClient shop={shop} />;
}
