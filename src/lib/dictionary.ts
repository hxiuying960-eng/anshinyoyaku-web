import allergenDictRaw from "@data/allergen-dict.json";
import blockableOptionsRaw from "@data/blockable-options.json";
import houseRulesRaw from "@data/house-rules.json";

export type SupportedLang = "ko" | "zh-TW" | "en" | "zh-CN";

export interface DictItem {
  id: string;
  ko: string;
  "zh-TW": string;
  en: string;
  "zh-CN": string;
  jp: string;
}

export interface AllergenDict {
  statutory: DictItem[];
  other: DictItem[];
  dietary: DictItem[];
}

export interface BlockableOption {
  id: string;
  jpLabel: string;
}

export interface HouseRule {
  id: string;
  jpShort: string;
  jpLabel: string;
  ko: string;
  "zh-TW": string;
  en: string;
  "zh-CN": string;
}

export const ALLERGEN_DICT: AllergenDict = allergenDictRaw as AllergenDict;
export const BLOCKABLE_OPTIONS: BlockableOption[] = blockableOptionsRaw as BlockableOption[];
export const HOUSE_RULES: HouseRule[] = houseRulesRaw as HouseRule[];

const ALL_ITEMS: DictItem[] = [
  ...ALLERGEN_DICT.statutory,
  ...ALLERGEN_DICT.other,
  ...ALLERGEN_DICT.dietary,
];

const ITEM_BY_ID = new Map<string, DictItem>(ALL_ITEMS.map((item) => [item.id, item]));
const RULE_BY_ID = new Map<string, HouseRule>(HOUSE_RULES.map((rule) => [rule.id, rule]));

/**
 * Strictly maps allergen/dietary IDs to exact DictItem entries from data/allergen-dict.json.
 */
export function getDictItemsByIds(ids: string[]): DictItem[] {
  return ids
    .map((id) => ITEM_BY_ID.get(id))
    .filter((item): item is DictItem => Boolean(item));
}

/**
 * Strictly maps allergen/dietary IDs to exact Japanese labels from data/allergen-dict.json.
 * Zero AI translation.
 */
export function mapIdsToJapanese(ids: string[]): string[] {
  return ids
    .map((id) => ITEM_BY_ID.get(id)?.jp)
    .filter((jp): jp is string => Boolean(jp));
}

/**
 * Strictly maps allergen/dietary IDs to the guest's selected language from data/allergen-dict.json.
 */
export function mapIdsToGuestLang(ids: string[], lang: SupportedLang): string[] {
  return ids
    .map((id) => ITEM_BY_ID.get(id)?.[lang])
    .filter((label): label is string => Boolean(label));
}

export function getActiveHouseRules(activeIds: string[]): HouseRule[] {
  return activeIds
    .map((id) => RULE_BY_ID.get(id))
    .filter((r): r is HouseRule => Boolean(r));
}
