import pricingJson from "../content/pricing.json";

// Single reader of content/pricing.json. Pages and components must format
// prices through this file only, so every amount is shown consistently.

export type PriceQualifier = "fixed" | "from" | "custom" | "free";
export type PriceUnit =
  | "per participant"
  | "per employee"
  | "per organisation"
  | "per month";
export type Audience = "ngo" | "sme";

export interface PriceItem {
  id: string;
  name: string;
  qualifier: PriceQualifier;
  amount: number | null;
  unit: PriceUnit | null;
  condition: string | null;
  scope: string[] | null;
  positioning: string[] | null;
  note: string | null;
  audiences: Audience[];
}

export interface PriceGroup {
  id: string;
  name: string;
  curriculumTitle?: string;
  curriculum?: string[];
  groupNote?: string;
  items: PriceItem[];
}

interface PricingData {
  currency: string;
  groups: PriceGroup[];
}

const data = pricingJson as unknown as PricingData;

function formatAmount(amount: number): string {
  return amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

/** The one approved way to show a price, for example "Starting from KSh 75,000 per organisation". */
export function formatPrice(item: PriceItem): string {
  if (item.qualifier === "free") return "Free";
  if (item.qualifier === "custom") return "Tailored quotation";

  if (item.amount === null) {
    throw new Error(
      `pricing.json: item "${item.id}" has qualifier "${item.qualifier}" but no amount.`
    );
  }

  const base = `${data.currency} ${formatAmount(item.amount)}`;
  const withUnit = item.unit ? `${base} ${item.unit}` : base;
  return item.qualifier === "from" ? `Starting from ${withUnit}` : withUnit;
}

/** Groups and items shown to one audience. Groups left with no items are dropped. */
export function getPricingGroups(audience: Audience): PriceGroup[] {
  return data.groups
    .map((group) => ({
      ...group,
      items: group.items.filter((item) => item.audiences.includes(audience)),
    }))
    .filter((group) => group.items.length > 0);
}

/** One item by id, for pages that need a single price. Throws if the id is unknown. */
export function getPriceItem(id: string): PriceItem {
  for (const group of data.groups) {
    const found = group.items.find((item) => item.id === id);
    if (found) return found;
  }
  throw new Error(`pricing.json: no item with id "${id}".`);
}
