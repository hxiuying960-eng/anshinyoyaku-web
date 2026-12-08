import DemoContainer from "@/components/DemoContainer";
import { BLOCKABLE_OPTIONS, HOUSE_RULES } from "@/lib/dictionary";

export const dynamic = "force-dynamic";

const VALID_RULE_IDS = new Set(HOUSE_RULES.map((r) => r.id));
const VALID_BLOCK_IDS = new Set(BLOCKABLE_OPTIONS.map((b) => b.id));

function parseCsvIds(raw: string | undefined, validSet: Set<string>, fallback: string[]): string[] {
  if (raw === undefined) return fallback;
  if (raw.trim() === "") return [];
  return raw
    .split(",")
    .map((s) => s.trim())
    .filter((id) => validSet.has(id));
}

export default async function DemoPage({
  searchParams,
}: {
  searchParams: Promise<{
    name?: string;
    rules?: string;
    block?: string;
    clean?: string;
  }>;
}) {
  const sp = await searchParams;
  const initialName = sp.name?.trim() || "炭火焼鳥 縁（ENISHI）京都・祇園";
  const initialRules = parseCsvIds(sp.rules, VALID_RULE_IDS, [
    "otoshi",
    "one_drink",
    "cash_only",
    "two_hours",
  ]);
  const initialBlock = parseCsvIds(sp.block, VALID_BLOCK_IDS, [
    "vegan",
    "halal",
    "gluten_free",
    "veg_nodashi",
  ]);
  const isCleanMode = sp.clean === "1";

  return (
    <DemoContainer
      initialName={initialName}
      initialRules={initialRules}
      initialBlock={initialBlock}
      isCleanMode={isCleanMode}
    />
  );
}
