export const CADENCES = ["once", "weekly", "monthly", "yearly"] as const;
export type Cadence = (typeof CADENCES)[number];

export const KINDS = ["in", "out"] as const;
export type Kind = (typeof KINDS)[number];

export const IN_CATEGORIES = ["Sales", "Wholesale", "Retainers", "Other"] as const;
export const OUT_CATEGORIES = [
  "Rent",
  "Payroll",
  "Supplies",
  "Software",
  "Insurance",
  "Utilities",
  "Tax",
  "Other",
] as const;
export type Category =
  | (typeof IN_CATEGORIES)[number]
  | (typeof OUT_CATEGORIES)[number];

export const CURRENCIES = ["USD", "PKR", "EUR", "GBP"] as const;
export type Currency = (typeof CURRENCIES)[number];

export type LineItem = {
  id: string;
  name: string;
  amount: number;
  kind: Kind;
  cadence: Cadence;
  startDate: string;
  endDate?: string;
  category: Category;
};

export type Scenario = {
  id: string;
  name: string;
  blurb: string;
  enabled: boolean;
  items: LineItem[];
};

export type Workspace = {
  name: string;
  cashOnHand: number;
  asOf: string;
  currency: Currency;
  items: LineItem[];
  scenarios: Scenario[];
};

export type WeekPoint = {
  week: number;
  date: string;
  cash: number;
};

export type RunwayStatus = "critical" | "tight" | "stable" | "buoyant";

export type Projection = {
  points: WeekPoint[];
  zeroDate: string | null;
  daysUntilZero: number | null;
  weeksUntilZero: number | null;
  monthlyIn: number;
  monthlyOut: number;
  monthlyNet: number;
  largestLeak: { name: string; monthly: number } | null;
  status: RunwayStatus;
};
