export type DemoIngredientKey = "chicken" | "carrot" | "tofu" | "noodles" | "cabbage";
export type DemoMealGroup = "A" | "B" | "shared";

export type DemoCounts = {
  A: number;
  B: number;
};

export type DemoIngredient = {
  key: DemoIngredientKey;
  group: DemoMealGroup;
  gramsPerServing: number;
  pricePerJin: number;
};

export type DemoCalculationRow = DemoIngredient & {
  servings: number;
  quantityJin: number | null;
  cost: number | null;
  priceAvailable: boolean;
  unitVerified: boolean;
};

export type DemoCalculation = {
  rows: DemoCalculationRow[];
  totalServings: number;
  totalCost: number | null;
  totalCostComplete: boolean;
  costPerPersonA: number | null;
  costPerPersonB: number | null;
};

export const DEMO_INGREDIENTS: DemoIngredient[] = [
  { key: "chicken", group: "A", gramsPerServing: 120, pricePerJin: 18 },
  { key: "carrot", group: "A", gramsPerServing: 40, pricePerJin: 4 },
  { key: "tofu", group: "B", gramsPerServing: 100, pricePerJin: 12 },
  { key: "noodles", group: "B", gramsPerServing: 80, pricePerJin: 7 },
  { key: "cabbage", group: "shared", gramsPerServing: 50, pricePerJin: 3 },
];

const roundMoney = (value: number) => Math.round((value + Number.EPSILON) * 100) / 100;
const roundQuantity = (value: number) => Math.round((value + Number.EPSILON) * 10000) / 10000;

export function calculateMenuDemo(
  counts: DemoCounts,
  options: {
    prices?: Partial<Record<DemoIngredientKey, number | null>>;
    specialUnitKeys?: ReadonlySet<DemoIngredientKey>;
  } = {},
): DemoCalculation {
  const normalizedCounts: DemoCounts = {
    A: Math.max(0, Math.floor(Number.isFinite(counts.A) ? counts.A : 0)),
    B: Math.max(0, Math.floor(Number.isFinite(counts.B) ? counts.B : 0)),
  };
  const prices = options.prices ?? {};
  const specialUnitKeys = options.specialUnitKeys ?? new Set<DemoIngredientKey>();

  const rows = DEMO_INGREDIENTS.map((ingredient) => {
    const servings =
      ingredient.group === "A"
        ? normalizedCounts.A
        : ingredient.group === "B"
          ? normalizedCounts.B
          : normalizedCounts.A + normalizedCounts.B;
    const quantity = (ingredient.gramsPerServing * servings) / 500;
    const configuredPrice = prices[ingredient.key];
    const price: number | null =
      configuredPrice === undefined ? ingredient.pricePerJin : configuredPrice;
    const unitVerified = !specialUnitKeys.has(ingredient.key);
    const priceAvailable = price !== null;
    const cost =
      quantity === 0
        ? 0
        : unitVerified && priceAvailable
          ? roundMoney(quantity * price)
          : null;

    return {
      ...ingredient,
      pricePerJin: price ?? ingredient.pricePerJin,
      servings,
      quantityJin: unitVerified ? roundQuantity(quantity) : null,
      cost,
      priceAvailable,
      unitVerified,
    };
  });

  const totalCostComplete = rows.every((row) => row.cost !== null);
  const totalCost = totalCostComplete
    ? roundMoney(rows.reduce((sum, row) => sum + (row.cost ?? 0), 0))
    : null;

  const personCost = (group: "A" | "B") => {
    const activeRows = DEMO_INGREDIENTS.filter(
      (ingredient) => ingredient.group === group || ingredient.group === "shared",
    );
    const missingValue = activeRows.some((ingredient) => {
      const price = prices[ingredient.key] === undefined
        ? ingredient.pricePerJin
        : prices[ingredient.key];
      return specialUnitKeys.has(ingredient.key) || price === null;
    });
    if (missingValue) return null;
    return roundMoney(
      activeRows.reduce((sum, ingredient) => {
        const price = prices[ingredient.key] === undefined
          ? ingredient.pricePerJin
          : prices[ingredient.key];
        return sum + (ingredient.gramsPerServing / 500) * (price ?? 0);
      }, 0),
    );
  };

  return {
    rows,
    totalServings: normalizedCounts.A + normalizedCounts.B,
    totalCost,
    totalCostComplete,
    costPerPersonA: personCost("A"),
    costPerPersonB: personCost("B"),
  };
}
