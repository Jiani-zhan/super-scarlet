import { useEffect, useRef, useState } from "react";
import { Calculator, ChevronDown, ClipboardList, FileText, ZoomIn } from "lucide-react";
import { useLang } from "./i18n";
import {
  calculateMenuDemo,
  type DemoCounts,
  type DemoIngredientKey,
} from "./menu-automation-model";

type Language = "en" | "zh";
type OutputTab = "breakdown" | "upload" | "publicMenu";

type WorkbookEvidenceItem = {
  src: string;
  englishSrc: string;
  alt: Record<Language, string>;
  caption: Record<Language, string>;
  contribution: Record<Language, string>;
};

function workbookEvidenceSrc(item: WorkbookEvidenceItem, lang: Language) {
  return lang === "en" ? item.englishSrc : item.src;
}

// These are user-supplied renders of source-workbook ranges with sample values.
// Keep original aspect ratios and use no other spreadsheet imagery here.
const workbookEvidence: WorkbookEvidenceItem[] = [
  {
    src: "https://portfolio-showcase-scarletzhan0724.replit.app/images/menu-automation/menu-overview.png",
    englishSrc: "https://portfolio-showcase-scarletzhan0724.replit.app/images/menu-automation/en/menu-overview.svg?v=20261021-1",
    alt: {
      en: "English presentation of a workbook excerpt with anonymized sample values showing the weekly menu and linked calculations",
      zh: "以示例值替换敏感信息后的原始每周菜单工作簿局部渲染",
    },
    caption: {
      en: "Weekly menu & calculations",
      zh: "每周菜单及关联计算区域",
    },
    contribution: {
      en: "One menu connects recipe quantities, prices, and purchasing needs.",
      zh: "一份菜单连接菜谱用量、价格与采购需求。",
    },
  },
  {
    src: "https://portfolio-showcase-scarletzhan0724.replit.app/images/menu-automation/recipe-library.png",
    englishSrc: "https://portfolio-showcase-scarletzhan0724.replit.app/images/menu-automation/en/recipe-library.svg?v=20261021-1",
    alt: {
      en: "English presentation of a workbook excerpt with anonymized sample values showing the recipe library",
      zh: "以示例值替换敏感信息后的原始菜谱库局部渲染",
    },
    caption: {
      en: "Recipe library",
      zh: "菜谱库",
    },
    contribution: {
      en: "Maintain a recipe once and reuse its ingredient quantities.",
      zh: "菜谱只需维护一次，食材用量即可重复使用。",
    },
  },
  {
    src: "https://portfolio-showcase-scarletzhan0724.replit.app/images/menu-automation/ingredient-breakdown.png",
    englishSrc: "https://portfolio-showcase-scarletzhan0724.replit.app/images/menu-automation/en/ingredient-breakdown.svg?v=20261021-1",
    alt: {
      en: "English presentation of a workbook excerpt with anonymized sample values showing ingredient quantities and totals",
      zh: "以示例值替换敏感信息后的原始食材分解表局部渲染",
    },
    caption: {
      en: "Ingredient breakdown",
      zh: "食材分解表",
    },
    contribution: {
      en: "Turn per-person portions into quantities for the kitchen.",
      zh: "将每人份量换算为厨房所需的食材总量。",
    },
  },
  {
    src: "https://portfolio-showcase-scarletzhan0724.replit.app/images/menu-automation/system-output.png",
    englishSrc: "https://portfolio-showcase-scarletzhan0724.replit.app/images/menu-automation/en/system-output.svg?v=20261021-1",
    alt: {
      en: "English presentation of a workbook excerpt with anonymized sample values showing structured operational output",
      zh: "以示例值替换敏感信息后的原始运营上传输出局部渲染",
    },
    caption: {
      en: "System upload data",
      zh: "结构化运营输出",
    },
    contribution: {
      en: "Prepare structured rows for the business system.",
      zh: "整理成可供业务系统录入的结构化数据。",
    },
  },
  {
    src: "https://portfolio-showcase-scarletzhan0724.replit.app/images/menu-automation/public-menu.png",
    englishSrc: "https://portfolio-showcase-scarletzhan0724.replit.app/images/menu-automation/en/public-menu.svg?v=20261021-1",
    alt: {
      en: "English presentation of a workbook excerpt with anonymized sample values showing the public menu",
      zh: "以示例值替换敏感信息后的原始公示菜单输出局部渲染",
    },
    caption: {
      en: "Public menu",
      zh: "公示菜单预览",
    },
    contribution: {
      en: "Prepare a readable menu for review and communication.",
      zh: "整理成便于复核和沟通的菜单。",
    },
  },
];

const sheets = [
  {
    id: "weekly-quotes",
    group: "reference",
    names: { en: "Weekly Quotes", zh: "每周报价" },
    purpose: {
      en: "A weekly product reference with purchasing name, code, unit, price, and category.",
      zh: "每周商品参考表，记录采购名称、编码、单位、价格和类别。",
    },
    dependencies: { en: "Maintained weekly; looked up by the menu and ingredient breakdown.", zh: "每周维护；供菜单和食材分解表查询。" },
    headers: { en: ["Product", "Code", "Unit", "Price / jin"], zh: ["商品", "编码", "单位", "每斤价格"] },
    row: { en: ["Demo carrot", "DEMO-C01", "jin", "¥4.00"], zh: ["示例胡萝卜", "DEMO-C01", "斤", "¥4.00"] },
  },
  {
    id: "recipe-library",
    group: "reference",
    names: { en: "Recipe Library", zh: "菜谱库" },
    purpose: {
      en: "Recipe names, up to seven ingredient and gram pairs, plus notes.",
      zh: "维护菜品名称、最多七组食材与克重，以及备注。",
    },
    dependencies: { en: "Feeds ingredient expansion and menu calculations; names must match exactly.", zh: "为食材分解和菜单计算提供数据；名称需要精确匹配。" },
    headers: { en: ["Dish", "Ingredient 1", "Grams", "Notes"], zh: ["菜品", "食材1", "克重", "备注"] },
    row: { en: ["Citrus Chicken Bowl", "Demo chicken", "120", "Sample only"], zh: ["柑橘鸡肉碗", "示例鸡肉", "120", "仅为示例"] },
  },
  {
    id: "display-name-mapping",
    group: "reference",
    names: { en: "Display Name Mapping", zh: "公示名称映射" },
    purpose: {
      en: "Separates purchasing names from the ingredient names shown on a public menu.",
      zh: "将采购名称与公示菜单上显示的食材名称分开维护。",
    },
    dependencies: { en: "Used when building the public menu preview.", zh: "生成公示菜单预览时使用。" },
    headers: { en: ["Purchase name", "Public display name"], zh: ["采购名称", "公示名称"] },
    row: { en: ["Demo chicken", "Chicken"], zh: ["示例鸡肉", "鸡肉"] },
  },
  {
    id: "ingredient-unit-library",
    group: "reference",
    names: { en: "Ingredient Unit Library", zh: "食材单位库" },
    purpose: {
      en: "Stores ingredient-specific units and special-unit references, such as pieces or packages, for review.",
      zh: "维护食材对应单位与需要复核的特殊单位换算，例如个或包。",
    },
    dependencies: { en: "Supports quantity output; special conversions need human verification.", zh: "支持数量输出；特殊单位换算需要人工确认。" },
    headers: { en: ["Ingredient", "Stored unit", "Review"], zh: ["食材", "记录单位", "复核"] },
    row: { en: ["Demo carrot", "jin", "Check special units"], zh: ["示例胡萝卜", "斤", "检查特殊单位"] },
  },
  {
    id: "customer-code-mapping",
    group: "reference",
    names: { en: "Customer Code Mapping", zh: "客户编码映射" },
    purpose: {
      en: "Maps a customer name to the synthetic or operational code used by output formats.",
      zh: "将客户名称映射为输出格式使用的模拟或运营编码。",
    },
    dependencies: { en: "Used by system-upload data; exact customer names matter.", zh: "供系统上传数据使用；客户名称需要精确匹配。" },
    headers: { en: ["Customer", "Code"], zh: ["客户", "编码"] },
    row: { en: ["Demo School A", "DEMO001"], zh: ["示例学校A", "DEMO001"] },
  },
  {
    id: "menu",
    group: "calculation",
    names: { en: "Menu", zh: "菜单" },
    purpose: {
      en: "Holds five-day A/B meal choices, serving counts, recipe ingredients, grams, prices, costs, and total quantities.",
      zh: "记录五日 A/B 餐选择、用餐人数、配方食材、克重、价格、成本和总数量。",
    },
    dependencies: { en: "Joins recipe and quote references; shared dishes use A plus B diners.", zh: "关联菜谱和报价；共同菜品按 A 餐加 B 餐人数计算。" },
    headers: { en: ["Meal", "Dish", "Servings", "Ingredient"], zh: ["餐别", "菜品", "人数", "食材"] },
    row: { en: ["A", "Citrus Chicken Bowl", "20", "Demo chicken"], zh: ["A", "柑橘鸡肉碗", "20", "示例鸡肉"] },
  },
  {
    id: "ingredient-breakdown",
    group: "output",
    names: { en: "Ingredient Breakdown", zh: "食材分解表" },
    purpose: {
      en: "Expands selected dishes into ingredient quantities and estimated purchasing costs.",
      zh: "将所选菜品拆解为食材数量和预估采购成本。",
    },
    dependencies: { en: "Uses menu selections, recipe amounts, quote prices, and unit references.", zh: "使用菜单选择、配方克重、报价和单位参考。" },
    headers: { en: ["Ingredient", "Quantity", "Unit", "Estimated cost"], zh: ["食材", "数量", "单位", "预估成本"] },
    row: { en: ["Demo chicken", "4.8", "jin", "¥86.40"], zh: ["示例鸡肉", "4.8", "斤", "¥86.40"] },
  },
  {
    id: "system-upload-format",
    group: "output",
    names: { en: "System Upload Format", zh: "系统上传格式" },
    purpose: {
      en: "Prepares dated customer and document fields with ingredient, quantity, unit, and notes.",
      zh: "整理日期、客户和单据字段，以及食材、数量、单位和备注。",
    },
    dependencies: { en: "Uses customer-code mapping and reviewed quantity outputs; it is prepared data, not an automatic integration.", zh: "使用客户编码映射和经复核的数量；这是预备数据，并非自动系统集成。" },
    headers: { en: ["Customer code", "Document", "Ingredient", "Quantity"], zh: ["客户编码", "单据", "食材", "数量"] },
    row: { en: ["DEMO001", "Sample order", "Demo chicken", "4.8 jin"], zh: ["DEMO001", "示例订单", "示例鸡肉", "4.8斤"] },
  },
  {
    id: "public-menu",
    group: "output",
    names: { en: "Public Menu", zh: "公示菜单" },
    purpose: {
      en: "Builds a menu with dish names, display ingredient names, and per-person grams.",
      zh: "生成包含菜品名称、公示食材名称和每人克重的菜单。",
    },
    dependencies: { en: "Uses menu choices, recipes, and display-name mapping; final human review is required.", zh: "使用菜单选择、菜谱和公示名称映射；发布前必须人工复核。" },
    headers: { en: ["Dish", "Display ingredients", "Per person"], zh: ["菜品", "公示食材", "每人份量"] },
    row: { en: ["Citrus Chicken Bowl", "Chicken · carrot", "160 g"], zh: ["柑橘鸡肉碗", "鸡肉 · 胡萝卜", "160克"] },
  },
  {
    id: "instructions",
    group: "instructions",
    names: { en: "Instructions", zh: "使用说明" },
    purpose: {
      en: "A six-step operating checklist for refreshing inputs, preparing a menu, reviewing exceptions, and checking outputs.",
      zh: "六步操作清单，用于更新数据、准备菜单、检查例外情况并复核输出。",
    },
    dependencies: { en: "Guides people through the workbook; it does not replace judgment or final review.", zh: "引导使用者操作工作簿；不能替代判断和最终复核。" },
    headers: { en: ["Step", "Action"], zh: ["步骤", "操作"] },
    row: { en: ["1", "Refresh quotes and reference data"], zh: ["1", "更新报价与参考数据"] },
  },
] as const;

const translations = {
  en: {
    disclaimer: "Reconstructed interactive demonstration using sample data.",
    editorialTitle: "From school menus to purchasing plans",
    opening:
      "I built an Excel automation tool for a school meal operations team, turning nutritionist-designed menus into ingredient quantities, purchasing costs, and operational documents while reducing repetitive copying and calculation.",
    roleContext: "Independently built during a supply chain internship, Jun–Aug 2026.",
    evidenceTitle: "Inside the workbook",
    evidenceIntro: "English presentations of workbook excerpts using anonymized sample values. The source workbook uses Chinese labels.",
    evidencePending: "Your prepared workbook excerpts will appear here.",
    evidencePendingDetail: "This space is reserved for the original-workbook visuals and contribution captions.",
    enlargeImage: "Enlarge workbook excerpt",
    enlargeLabel: "Click to enlarge",
    closeImage: "Close enlarged image",
    zoomIn: "Zoom in",
    zoomOut: "Zoom out",
    resetZoom: "Reset zoom",
    beforeAfter: "The workflow change",
    flowTitle: "How the tool works",
    flowSteps: [
      ["Input", "Menu + A/B diner counts", "Nutritionists choose dishes and enter diner counts for each meal."],
      ["Process", "Recipe and price lookups", "The tool expands recipes and calculates ingredient quantities and purchasing costs."],
      ["Output", "Operational documents", "It prepares breakdown sheets, system-upload data, and public menus for review."],
    ],
    formulaSpotlight: "A calculation, traced",
    menuFormulaLabel: "Menu K4 · source formula excerpt",
    formulaResult: "90 g × 200 diners ÷ 500 = 36 jin",
    costExample: "90 g × sample ¥16 / jin ÷ 500 = ¥2.88 per serving",
    recipeFormulaLabel: "Recipe lookup · source formula excerpt",
    beforeStatement: "A three-person nutritionist team spent about three working days each week on repeated preparation across the full client portfolio.",
    afterStatement: "About 10 minutes to review one client's menu results.",
    ownershipLabel: "My contribution",
    ownership: "I independently mapped the business process, designed cross-sheet matching and calculation rules, and built the tool. Nutritionists retain menu design and final review.",
    before: "Before",
    after: "After",
    metricSheets: "Worksheets",
    metricFormulas: "Formula cells",
    metricQuotes: "Weekly quote entries",
    metricRecipes: "Unique dish names",
    tryDemo: "Try a small example",
    howBuilt: "How I built it",
    workbookScale: "Workbook scale",
    formulaSourceNote: "Source formula excerpts from the inspected workbook. Reference tables and formulas need maintenance; the demo uses sample values.",
    reviewLine: "Nutritionists review prices, units, and the public menu before use.",
    architecture: "Workbook structure",
    architectureIntro: "Explore all 10 worksheets. Groups reflect their role in the workflow; select any sheet to inspect its purpose, dependencies, and a sample row.",
    groupReference: "Inputs & reference data",
    groupCalculation: "Calculation",
    groupOutput: "Outputs",
    groupInstructions: "Instructions",
    purpose: "Purpose",
    dependencies: "Dependencies",
    sample: "Sanitized miniature example",
    walkthrough: "Adjust the servings",
    walkthroughIntro: "Adjust A/B diner counts to see estimated quantities and per-person costs update.",
    calculationDetails: "View calculation details",
    demoSchool: "Demo School A",
    demoCode: "Synthetic client code",
    countA: "A meal servings",
    countB: "B meal servings",
    servings: "servings",
    formula: "Conceptual quantity formula",
    formulaText: "grams per serving × applicable diners ÷ 500 = jin",
    costFormula: "jin × synthetic RMB price per jin = estimated cost",
    groupLogic: "A dish uses A servings · B dish uses B servings · a shared dish uses A + B",
    expansion: "Expanded dish ingredients",
    ingredient: "Demo ingredient",
    meal: "Meal",
    gramsPerServing: "g / serving",
    diners: "Diners",
    totalQuantity: "Total quantity",
    quantity: "Quantity",
    unit: "Unit",
    demoUnit: "jin",
    price: "Price / jin",
    estimatedCost: "Estimated cost",
    costPerServing: "Cost per serving",
    perPersonCosts: "Estimated menu cost per person",
    personA: "A meal · per serving, incl. shared item",
    personB: "B meal · per serving, incl. shared item",
    totalSpend: "Estimated total procurement cost",
    incomplete: "Incomplete",
    complete: "Complete for this demo state",
    outputs: "Demo outputs",
    outputsIntro: "Choose one output. Each uses the current demo state.",
    breakdown: "Ingredient Breakdown",
    upload: "System Upload Preview",
    publicMenu: "Public Menu Preview",
    customer: "Customer",
    documentType: "Document type",
    notes: "Notes",
    date: "Date",
    demoRun: "Demo run",
    displayIngredients: "Display ingredients",
    quantityPerPerson: "Per-person recipe amount",
    reviewUnit: "Manual unit review",
    pending: "Review required",
    available: "Available",
    quality: "Exception examples",
    qualityIntro: "Turn on a scenario to see how it changes the sample output.",
    missingPrice: "Simulate a missing carrot price",
    duplicateName: "Simulate a duplicate public dish name",
    specialUnit: "Simulate a special carrot unit mapping",
    warningMissingPrice: "No quote price is available for demo carrot. Its cost and the combined total are unavailable until the price is reviewed. A missing value is not treated as zero.",
    warningDuplicate: "Two dishes now share the same public display name. Exact-name references can be ambiguous; review the mapping before using the menu.",
    warningSpecial: "Carrot is mapped to pieces in this scenario. No conversion from pieces to grams or jin is assumed; quantity and cost require explicit manual verification.",
    design: "Design decisions & contribution",
    designIntro: "The automation starts after human menu design. It connects maintained reference data to calculations and reviewable output formats.",
    decisionTitle: "What the workflow solves",
    decisions: [
      "Cross-sheet lookups connect dish, product, customer, and display names. Exact-name matching makes reference maintenance important.",
      "A/B portions use their own diner counts; shared dishes use the combined count.",
      "Gram-to-jin conversion and quoted prices estimate purchasing quantities and costs.",
      "Display names stay separate from purchasing names, and prepared upload data stays separate from a live system integration.",
      "Nutritionists retain menu design and the final review of prices, special units, and public-menu ingredient lists.",
    ],
    maintenance: "Maintenance workflow",
    maintenanceSteps: ["Refresh weekly quotes", "Maintain recipes and name/unit/customer maps", "Choose the menu and enter A/B counts", "Review missing prices and special units", "Confirm client and document details", "Review the public menu and every final output"],
    formulaNotes: "Conceptual formula patterns",
    formulaNote: "The source workbook uses VLOOKUP, IFERROR, arithmetic, concatenation, and conditional formatting. These simplified examples explain the logic and are not copied source formulas.",
    dishA: "Citrus Chicken Bowl",
    dishB: "Tofu Noodle Bowl",
    sharedDish: "Seasonal Cabbage",
    chicken: "Demo chicken",
    carrot: "Demo carrot",
    tofu: "Demo tofu",
    noodles: "Demo noodles",
    cabbage: "Demo cabbage",
    publicChicken: "Chicken",
    publicCarrot: "Carrot",
    publicTofu: "Tofu",
    publicNoodles: "Noodles",
    publicCabbage: "Cabbage",
    groupA: "A",
    groupB: "B",
    shared: "Shared",
    grams: "g",
    jin: "jin",
    quantityUnavailable: "Needs review",
    costUnavailable: "Unavailable",
    missing: "Missing",
    formulaLabel: "Calculation trace",
    duplicate: "Duplicate name",
    unitReview: "Unit review",
    priceReview: "Price review",
    rowCount: "316 distinct recipes across 322 entries",
  },
  zh: {
    disclaimer: "使用示例数据重构的交互式演示。",
    editorialTitle: "从学校菜单到采购与运营文档",
    opening: "我为学校供餐团队搭建了一套 Excel 自动化工具，把营养师确定的菜单转成食材用量、采购成本和运营文档，减少反复复制粘贴与计算。",
    roleContext: "供应链实习期间独立搭建 · 2026年6月至8月",
    evidenceTitle: "看看实际工具",
    evidenceIntro: "原始工作簿局部渲染，敏感字段以示例值替换。",
    evidencePending: "准备好的工作簿节选将在此展示。",
    evidencePendingDetail: "此处预留原始工作簿视觉材料及贡献说明。",
    enlargeImage: "放大工作簿节选",
    enlargeLabel: "点击放大",
    closeImage: "关闭放大图片",
    zoomIn: "放大",
    zoomOut: "缩小",
    resetZoom: "重置缩放",
    beforeAfter: "工作流程的变化",
    flowTitle: "工具如何运作",
    flowSteps: [
      ["输入", "菜单与 A/B 用餐人数", "营养师选择菜品并录入每餐人数。"],
      ["处理", "查询菜谱与价格", "工具拆解菜谱，并计算食材用量和采购成本。"],
      ["输出", "运营文档", "生成分解单、系统上传数据和公示菜单，供团队复核。"],
    ],
    formulaSpotlight: "计算逻辑示例",
    menuFormulaLabel: "菜单 K4 · 原工作簿公式节选",
    formulaResult: "90克 × 200人 ÷ 500 = 36斤",
    costExample: "90克 × 示例价格¥16/斤 ÷ 500 = 每人¥2.88",
    recipeFormulaLabel: "菜谱查询 · 原工作簿公式节选",
    beforeStatement: "三人营养师团队每周约花三个工作日，为整个客户组合重复准备菜单数据。",
    afterStatement: "每个客户的菜单结果约需10分钟复核。",
    ownershipLabel: "我的贡献",
    ownership: "我独立梳理业务流程、设计表格之间的匹配与计算规则，并搭建了整套工具。营养师负责菜单设计与最终复核。",
    before: "使用前",
    after: "之后",
    metrics: "工作簿规模",
    metricSheets: "工作表",
    metricFormulas: "公式单元格",
    metricQuotes: "每周报价条目",
    metricRecipes: "不同菜品名称",
    tryDemo: "试着调整用餐人数",
    howBuilt: "我如何搭建",
    workbookScale: "工作簿规模",
    formulaSourceNote: "以下为经检查的工作簿公式节选。参考表和公式需要维护，演示计算使用示例值。",
    reviewLine: "营养师在使用前复核价格、单位和公示菜单。",
    architecture: "工作簿结构",
    architectureIntro: "浏览全部10个工作表。分组依据是它们在流程中的作用。选择工作表可查看用途、依赖关系和示例行。",
    groupReference: "输入与参考数据",
    groupCalculation: "计算",
    groupOutput: "输出",
    groupInstructions: "操作说明",
    purpose: "用途",
    dependencies: "依赖关系",
    sample: "脱敏迷你示例",
    walkthrough: "调整用餐人数",
    walkthroughIntro: "调整 A/B 餐人数，查看预估用量和每人菜单成本如何变化。",
    calculationDetails: "查看计算明细",
    demoSchool: "示例学校A",
    demoCode: "模拟客户编码",
    countA: "A 餐人数",
    countB: "B 餐人数",
    servings: "人",
    formula: "概念数量公式",
    formulaText: "每份克重 × 对应人数 ÷ 500 = 斤",
    costFormula: "斤数 × 虚构的每斤人民币价格 = 预估成本",
    groupLogic: "A 餐菜品使用 A 餐人数 · B 餐菜品使用 B 餐人数 · 共同菜品使用 A + B",
    expansion: "菜品食材拆解",
    ingredient: "示例食材",
    meal: "餐别",
    gramsPerServing: "克 / 份",
    diners: "人数",
    totalQuantity: "总数量",
    quantity: "数量",
    unit: "单位",
    demoUnit: "斤",
    price: "每斤价格",
    estimatedCost: "预估成本",
    costPerServing: "每人预估成本",
    perPersonCosts: "每人份菜单预估成本",
    personA: "A 餐每人，含共同菜品",
    personB: "B 餐每人，含共同菜品",
    totalSpend: "采购预估总成本",
    incomplete: "未完成",
    complete: "此演示状态已完成",
    outputs: "演示输出",
    outputsIntro: "选择一个输出，查看当前演示数据的对应结果。",
    breakdown: "食材分解表",
    upload: "系统上传预览",
    publicMenu: "公示菜单预览",
    customer: "客户",
    documentType: "单据类型",
    notes: "备注",
    date: "日期",
    demoRun: "演示数据",
    displayIngredients: "公示食材",
    quantityPerPerson: "每人配方克重",
    reviewUnit: "人工复核单位",
    pending: "需要复核",
    available: "可用",
    quality: "异常提示示例",
    qualityIntro: "开启一个场景，查看它如何影响示例输出。",
    missingPrice: "模拟胡萝卜报价缺失",
    duplicateName: "模拟公示菜名重复",
    specialUnit: "模拟胡萝卜特殊单位映射",
    warningMissingPrice: "示例胡萝卜没有可用报价。复核价格前，其成本和合计成本不可用。缺失值不会按零处理。",
    warningDuplicate: "两道菜现在使用相同的公示名称。精确名称引用可能产生歧义，使用菜单前请复核映射。",
    warningSpecial: "此场景将胡萝卜映射为“个”。系统不会假设个数可直接换算为克或斤；数量和成本需要人工明确核实。",
    design: "设计决策与工作贡献",
    designIntro: "自动化从人工完成菜单设计之后开始，将维护中的参考数据连接到计算和可复核的输出格式。",
    decisionTitle: "工作流程解决的问题",
    decisions: [
      "通过跨表查询关联菜品、商品、客户和公示名称。名称必须精确匹配，因此需要维护参考数据。",
      "A/B 餐按各自人数计算，共同菜品按两类人数之和计算。",
      "将克重换算为斤数，并结合报价估算采购数量和成本。",
      "公示名称与采购名称分开维护；预备上传数据也与实时系统集成区分开。",
      "营养师仍负责菜单设计，并最终复核价格、特殊单位和公示菜单食材清单。",
    ],
    maintenance: "维护流程",
    maintenanceSteps: ["更新每周报价", "维护菜谱及名称、单位、客户映射", "选择菜单并录入 A/B 人数", "复核缺失价格和特殊单位", "确认客户与单据信息", "检查公示菜单和所有最终输出"],
    formulaNotes: "概念公式逻辑",
    formulaNote: "原工作簿使用 VLOOKUP、IFERROR、算术、文本拼接和条件格式。以下简化示例用于解释逻辑，并非复制原工作簿公式。",
    dishA: "柑橘鸡肉碗",
    dishB: "豆腐面碗",
    sharedDish: "时令卷心菜",
    chicken: "示例鸡肉",
    carrot: "示例胡萝卜",
    tofu: "示例豆腐",
    noodles: "示例面条",
    cabbage: "示例卷心菜",
    publicChicken: "鸡肉",
    publicCarrot: "胡萝卜",
    publicTofu: "豆腐",
    publicNoodles: "面条",
    publicCabbage: "卷心菜",
    groupA: "A",
    groupB: "B",
    shared: "共同",
    grams: "克",
    jin: "斤",
    quantityUnavailable: "需要复核",
    costUnavailable: "不可用",
    missing: "缺失",
    formulaLabel: "计算过程",
    duplicate: "名称重复",
    unitReview: "单位复核",
    priceReview: "价格复核",
    rowCount: "322条记录对应316道不同菜品",
  },
} satisfies Record<Language, Record<string, unknown>>;

const outputTabs: OutputTab[] = ["breakdown", "upload", "publicMenu"];
const processIcons = [ClipboardList, Calculator, FileText] as const;
const ingredientNameKey: Record<DemoIngredientKey, string> = {
  chicken: "chicken",
  carrot: "carrot",
  tofu: "tofu",
  noodles: "noodles",
  cabbage: "cabbage",
};
const displayNameKey: Record<DemoIngredientKey, string> = {
  chicken: "publicChicken",
  carrot: "publicCarrot",
  tofu: "publicTofu",
  noodles: "publicNoodles",
  cabbage: "publicCabbage",
};

function formatMoney(value: number | null, lang: Language, copy: Record<string, any>) {
  if (value === null) return copy.costUnavailable;
  return `${lang === "en" ? "¥" : "¥"}${value.toFixed(2)}`;
}

function formatQuantity(value: number | null, lang: Language, copy: Record<string, any>) {
  if (value === null) return copy.quantityUnavailable;
  return `${Number(value.toFixed(4)).toString()} ${copy.jin}`;
}

function nextEvidenceZoom(scale: number, direction: 1 | -1) {
  const step = scale < 2 ? 0.25 : scale < 4 ? 0.5 : scale < 8 ? 1 : 2;
  return Math.min(12, Math.max(1, Number((scale + step * direction).toFixed(2))));
}

export function MenuAutomationCaseStudy() {
  const { lang } = useLang();
  const language = lang as Language;
  const copy = translations[language];
  const [activeOutput, setActiveOutput] = useState<OutputTab>("breakdown");
  const [demoSession, setDemoSession] = useState(0);
  const [selectedSheet, setSelectedSheet] = useState<string>("weekly-quotes");
  const [enlargedEvidence, setEnlargedEvidence] = useState<WorkbookEvidenceItem | null>(null);
  const [counts, setCounts] = useState<DemoCounts>({ A: 20, B: 16 });
  const [missingPrice, setMissingPrice] = useState(false);
  const [duplicateName, setDuplicateName] = useState(false);
  const [specialUnit, setSpecialUnit] = useState(false);
  const prices = { carrot: missingPrice ? null : undefined };
  const specialUnitKeys = new Set<DemoIngredientKey>(specialUnit ? ["carrot"] : []);
  const calculation = calculateMenuDemo(counts, { prices, specialUnitKeys });

  const t = (key: string) => (copy as Record<string, any>)[key] as string;
  const displayName = (key: DemoIngredientKey) => t(displayNameKey[key]);
  const ingredientName = (key: DemoIngredientKey) => t(ingredientNameKey[key]);
  const selectedSheetData = sheets.find((sheet) => sheet.id === selectedSheet) ?? sheets[0];
  const groupLabels = {
    reference: t("groupReference"),
    calculation: t("groupCalculation"),
    output: t("groupOutput"),
    instructions: t("groupInstructions"),
  };
  const groupedSheets = ["reference", "calculation", "output", "instructions"] as const;
  const rowByKey = (key: DemoIngredientKey) =>
    calculation.rows.find((row) => row.key === key)!;
  const setCount = (key: "A" | "B", value: string) => {
    const numeric = Number(value);
    setCounts((current) => ({
      ...current,
      [key]: Number.isFinite(numeric) ? Math.max(0, Math.floor(numeric)) : 0,
    }));
  };
  const resetScenarioState = () => {
    setMissingPrice(false);
    setDuplicateName(false);
    setSpecialUnit(false);
  };
  const resetDemoState = () => {
    setCounts({ A: 20, B: 16 });
    resetScenarioState();
    setActiveOutput("breakdown");
    setDemoSession((current) => current + 1);
  };
  const costStatus = calculation.totalCostComplete ? t("complete") : t("incomplete");
  const publicDishB = duplicateName ? t("dishA") : t("dishB");

  const sharedPerPersonCost = demoSharedPerPersonCost(calculation);
  const dishAPerPersonCost =
    calculation.costPerPersonA === null || sharedPerPersonCost === null
      ? null
      : Number((calculation.costPerPersonA - sharedPerPersonCost).toFixed(2));
  const dishBPerPersonCost =
    calculation.costPerPersonB === null || sharedPerPersonCost === null
      ? null
      : Number((calculation.costPerPersonB - sharedPerPersonCost).toFixed(2));

  const outputTitle: Record<OutputTab, string> = {
    breakdown: t("breakdown"),
    upload: t("upload"),
    publicMenu: t("publicMenu"),
  };
  const hasActiveScenarios = missingPrice || duplicateName || specialUnit;

  return (
    <div className="px-5 py-7 md:px-10 md:py-10">
      <header className="border-b border-black/10 pb-7 md:pb-9">
        <h2 className="max-w-4xl font-display text-3xl font-bold leading-tight tracking-tight md:text-5xl">
          {t("editorialTitle")}
        </h2>
        <p className="mt-5 max-w-3xl text-base leading-7 text-[#333]">{t("opening")}</p>
        <p className="mt-3 font-mono text-xs leading-6 tracking-wide text-[#666]">{t("roleContext")}</p>
      </header>

      <section aria-labelledby="menu-case-flow-heading" className="mt-8 border-b border-black/15 pb-8 md:mt-10 md:pb-10">
        <h3 id="menu-case-flow-heading" className="mb-5 font-display text-2xl font-bold">{t("flowTitle")}</h3>
        <ol className="grid gap-3 md:grid-cols-3">
          {(copy.flowSteps as [string, string, string][]).map(([stage, title, description], index) => {
            const StepIcon = processIcons[index] ?? FileText;
            return (
              <li key={stage} className="min-w-0 border border-black/15 border-t-4 border-t-primary bg-white p-5 md:p-6">
                <div className="flex items-center justify-between gap-4">
                  <span className="font-mono text-xs tracking-wide text-[#666]">{stage}</span>
                  <span aria-hidden="true" className="flex h-10 w-10 items-center justify-center bg-primary/20">
                    <StepIcon className="h-5 w-5" />
                  </span>
                </div>
                <h4 className="mt-5 font-display text-xl font-bold leading-snug">{title}</h4>
                <p className="mt-3 text-base leading-7 text-[#555]">{description}</p>
              </li>
            );
          })}
        </ol>
      </section>

      <section aria-labelledby="menu-case-contribution-heading" className="mt-8 border-l-4 border-primary bg-[#f7f7f7] px-5 py-5 md:mt-10 md:px-7">
        <h3 id="menu-case-contribution-heading" className="font-display text-xl font-bold">{t("ownershipLabel")}</h3>
        <p className="mt-3 max-w-4xl text-base leading-7 text-[#333]">{t("ownership")}</p>
      </section>

      <section aria-labelledby="menu-case-workflow-heading" className="mt-9 md:mt-11">
        <h3 id="menu-case-workflow-heading" className="mb-5 font-display text-2xl font-bold">{t("beforeAfter")}</h3>
        <div className="grid gap-3 md:grid-cols-2">
          <ImpactStatement title={t("before")} body={t("beforeStatement")} />
          <ImpactStatement title={t("after")} body={t("afterStatement")} />
        </div>
      </section>

      <WorkbookEvidenceGallery
        lang={language}
        copy={copy}
        items={workbookEvidence}
        onEnlarge={setEnlargedEvidence}
      />

      <div className="mt-10 space-y-3 border-t border-black/15 pt-8 md:mt-12 md:pt-10">
        <details
          data-testid="disclosure-menu-demo"
          onToggle={(event) => {
            if (!event.currentTarget.open) resetDemoState();
          }}
          className="group/demo border border-black/15"
        >
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 bg-black px-5 py-5 text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black md:px-7">
            <span className="font-display text-xl font-bold md:text-2xl">{t("tryDemo")}</span>
            <ChevronDown aria-hidden="true" className="h-5 w-5 shrink-0 text-primary transition-transform group-open/demo:rotate-180" />
          </summary>
          <div className="space-y-8 border-t border-black/10 p-5 md:p-7">
            <div>
              <SectionHeading id="menu-case-walkthrough-heading" title={t("walkthrough")} subtitle={t("walkthroughIntro")} />
              <p className="mb-5 text-base leading-7 text-[#555]">{t("disclaimer")}</p>
              <div className="grid gap-4 md:grid-cols-2">
                <NumberInput label={t("countA")} value={counts.A} testId="input-menu-count-a" onChange={(value) => setCount("A", value)} suffix={t("servings")} />
                <NumberInput label={t("countB")} value={counts.B} testId="input-menu-count-b" onChange={(value) => setCount("B", value)} suffix={t("servings")} />
              </div>
              <p className="mt-4 max-w-3xl text-base leading-7 text-[#555]">{t("groupLogic")}</p>
              <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                <SummaryCard title={t("personA")} value={formatMoney(calculation.costPerPersonA, language, copy)} />
                <SummaryCard title={t("personB")} value={formatMoney(calculation.costPerPersonB, language, copy)} />
                <SummaryCard title={t("totalSpend")} value={formatMoney(calculation.totalCost, language, copy)} status={costStatus} />
              </div>
              <p className="mt-3 text-sm leading-6 text-[#666]" data-testid="text-demo-total-servings">
                {t("diners")}: {calculation.totalServings}
              </p>
              <details className="group/calculation mt-5 border border-black/15">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-4 py-4 text-base font-medium focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black">
                  {t("calculationDetails")}
                  <ChevronDown aria-hidden="true" className="h-5 w-5 shrink-0 transition-transform group-open/calculation:rotate-180" />
                </summary>
                <div className="border-t border-black/10 p-4">
                  <div className="grid gap-3 md:grid-cols-2">
                    <p className="bg-[#f7f7f7] p-4 text-base leading-7">{t("formulaText")}</p>
                    <p className="bg-[#f7f7f7] p-4 text-base leading-7">{t("costFormula")}</p>
                  </div>
                  <h4 className="mb-4 mt-6 font-display text-xl font-bold">{t("expansion")}</h4>
                  <div className="max-w-full overflow-x-auto border border-black/10">
                    <table className="w-full min-w-[760px] border-collapse text-left text-sm leading-6">
                      <thead className="bg-black text-white">
                        <tr>{[t("meal"), t("ingredient"), t("gramsPerServing"), t("diners"), t("totalQuantity"), t("price"), t("estimatedCost")].map((label) => <th key={label} className="px-3 py-3 font-mono font-normal">{label}</th>)}</tr>
                      </thead>
                      <tbody>
                        {calculation.rows.map((row) => (
                          <tr key={row.key} data-testid={`row-demo-ingredient-${row.key}`} className={row.cost === null ? "bg-amber-50" : "bg-white"}>
                            <td className="border-t border-black/10 px-3 py-3">{row.group === "shared" ? t("shared") : row.group}</td>
                            <td className="border-t border-black/10 px-3 py-3">{ingredientName(row.key)}</td>
                            <td className="border-t border-black/10 px-3 py-3">{row.gramsPerServing} {t("grams")}</td>
                            <td className="border-t border-black/10 px-3 py-3">{row.servings}</td>
                            <td className="border-t border-black/10 px-3 py-3">{formatQuantity(row.quantityJin, language, copy)}</td>
                            <td className="border-t border-black/10 px-3 py-3">{row.priceAvailable ? formatMoney(row.pricePerJin, language, copy) : t("missing")}</td>
                            <td className="border-t border-black/10 px-3 py-3">{formatMoney(row.cost, language, copy)}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </details>
            </div>

            <section aria-labelledby="menu-case-outputs-heading" className="border-t border-black/15 pt-7">
              <SectionHeading id="menu-case-outputs-heading" title={t("outputs")} subtitle={t("outputsIntro")} />
              <div className="mb-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-l-4 border-primary bg-[#f7f7f7] px-4 py-3 text-sm leading-6">
                <span><strong>{t("customer")}:</strong> {t("demoSchool")}</span>
                <span><strong>{t("demoCode")}:</strong> DEMO001</span>
                <span><strong>{t("date")}:</strong> {t("demoRun")}</span>
              </div>
              <div role="tablist" aria-label={t("outputs")} className="flex max-w-full gap-2 overflow-x-auto border-b border-black/15 pb-3">
                {outputTabs.map((tab, index) => (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    id={`menu-demo-output-tab-${tab}`}
                    aria-selected={activeOutput === tab}
                    aria-controls="menu-demo-output-panel"
                    onClick={() => setActiveOutput(tab)}
                    className={`shrink-0 border px-4 py-3 text-left text-sm leading-6 transition-colors ${
                      activeOutput === tab
                        ? "border-black bg-black text-primary"
                        : "border-black/15 bg-white text-[#444] hover:border-black"
                    }`}
                  >
                    <span className="mr-2 font-mono text-xs text-current/70">0{index + 1}</span>
                    {outputTitle[tab]}
                  </button>
                ))}
              </div>
              <div
                role="tabpanel"
                id="menu-demo-output-panel"
                aria-labelledby={`menu-demo-output-tab-${activeOutput}`}
                className="pt-5"
              >
                {activeOutput === "breakdown" && (
                  <OutputPanel title={t("breakdown")} index="01">
                    <div className="max-w-full overflow-x-auto">
                      <table className="w-full min-w-[600px] border-collapse text-left text-sm leading-6">
                        <thead className="bg-black text-white"><tr>{[t("ingredient"), t("diners"), t("totalQuantity"), t("price"), t("estimatedCost")].map((item) => <th key={item} className="px-3 py-3 font-mono font-normal">{item}</th>)}</tr></thead>
                        <tbody>{calculation.rows.map((row) => <tr key={row.key} className={row.cost === null ? "bg-amber-50" : ""}>
                          <td className="border-t border-black/10 px-3 py-3">{ingredientName(row.key)}</td>
                          <td className="border-t border-black/10 px-3 py-3">{row.servings}</td>
                          <td className="border-t border-black/10 px-3 py-3">{formatQuantity(row.quantityJin, language, copy)}</td>
                          <td className="border-t border-black/10 px-3 py-3">{row.priceAvailable ? formatMoney(row.pricePerJin, language, copy) : t("missing")}</td>
                          <td className="border-t border-black/10 px-3 py-3">{formatMoney(row.cost, language, copy)}</td>
                        </tr>)}</tbody>
                      </table>
                    </div>
                    <OutputTotal label={t("totalSpend")} value={formatMoney(calculation.totalCost, language, copy)} status={costStatus} />
                  </OutputPanel>
                )}
                {activeOutput === "upload" && (
                  <OutputPanel title={t("upload")} index="02">
                    <div className="max-w-full overflow-x-auto">
                      <table className="w-full min-w-[860px] border-collapse text-left text-sm leading-6">
                        <thead className="bg-black text-white"><tr>{[t("date"), t("customer"), t("documentType"), t("ingredient"), t("quantity"), t("unit"), t("notes")].map((item) => <th key={item} className="px-3 py-3 font-mono font-normal">{item}</th>)}</tr></thead>
                        <tbody>{calculation.rows.map((row) => {
                          const rowNote = !row.unitVerified ? t("unitReview") : !row.priceAvailable ? t("priceReview") : t("available");
                          const quantityCell = row.quantityJin === null
                            ? t("quantityUnavailable")
                            : Number(row.quantityJin.toFixed(4)).toString();
                          const unitCell = row.unitVerified ? t("demoUnit") : (language === "en" ? "piece · review" : "个 · 待复核");
                          return <tr key={row.key}>
                            <td className="border-t border-black/10 px-3 py-3">{t("demoRun")}</td>
                            <td className="border-t border-black/10 px-3 py-3">{t("demoSchool")} · DEMO001</td>
                            <td className="border-t border-black/10 px-3 py-3">{language === "en" ? "Sample order" : "示例订单"}</td>
                            <td className="border-t border-black/10 px-3 py-3">{ingredientName(row.key)}</td>
                            <td className="border-t border-black/10 px-3 py-3">{quantityCell}</td>
                            <td className="border-t border-black/10 px-3 py-3">{unitCell}</td>
                            <td className="border-t border-black/10 px-3 py-3">{rowNote}</td>
                          </tr>;
                        })}</tbody>
                      </table>
                    </div>
                    <p className="mt-4 text-base leading-7 text-[#666]">
                      {language === "en" ? "Prepared preview only. No external system is connected or updated." : "仅为预备数据预览，不会连接或更新外部系统。"}
                    </p>
                  </OutputPanel>
                )}
                {activeOutput === "publicMenu" && (
                  <OutputPanel title={t("publicMenu")} index="03">
                    <div className="max-w-full overflow-x-auto">
                      <table className="w-full min-w-[680px] border-collapse text-left text-sm leading-6">
                        <thead className="bg-black text-white"><tr>{[t("meal"), t("publicMenu"), t("displayIngredients"), t("quantityPerPerson"), t("diners"), t("costPerServing")].map((item) => <th key={item} className="px-3 py-3 font-mono font-normal">{item}</th>)}</tr></thead>
                        <tbody>
                          <PublicMenuRow lang={language} copy={copy} meal="A" dish={t("dishA")} ingredients={[displayName("chicken"), displayName("carrot")]} grams={160} diners={counts.A} cost={dishAPerPersonCost} />
                          <PublicMenuRow lang={language} copy={copy} meal="B" dish={publicDishB} ingredients={[displayName("tofu"), displayName("noodles")]} grams={180} diners={counts.B} cost={dishBPerPersonCost} duplicate={duplicateName} />
                          <PublicMenuRow lang={language} copy={copy} meal={t("shared")} dish={t("sharedDish")} ingredients={[displayName("cabbage")]} grams={50} diners={counts.A + counts.B} cost={rowByKey("cabbage").cost === null ? null : (rowByKey("cabbage").gramsPerServing / 500) * rowByKey("cabbage").pricePerJin} />
                        </tbody>
                      </table>
                    </div>
                    {duplicateName && <p className="mt-4 border-l-4 border-amber-500 bg-amber-50 px-4 py-3 text-base leading-7 text-amber-950">{t("duplicate")}: {t("dishA")} · {t("dishB")}</p>}
                    <p className="mt-4 text-base leading-7 text-[#666]">
                      {language === "en" ? "Sample only. Check ingredient details against the selected recipes." : "此处仅为示例。请对照所选菜谱检查食材信息。"}
                    </p>
                  </OutputPanel>
                )}
              </div>
            </section>

            <details
              key={demoSession}
              data-testid="disclosure-menu-exceptions"
              onToggle={(event) => {
                if (!event.currentTarget.open) resetScenarioState();
              }}
              className="group/exceptions border border-black/15"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-4 py-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black">
                <span className="font-display text-lg font-bold">{t("quality")}</span>
                <ChevronDown aria-hidden="true" className="h-5 w-5 shrink-0 transition-transform group-open/exceptions:rotate-180" />
              </summary>
              <div className="space-y-5 border-t border-black/10 p-4 md:p-5">
                <p className="text-base leading-7 text-[#555]">{t("qualityIntro")}</p>
                <p className="text-base leading-7 text-[#333]">{t("reviewLine")}</p>
                <div className="grid gap-3 md:grid-cols-3">
                  <ScenarioToggle testId="input-quality-missing-price" checked={missingPrice} onChange={setMissingPrice} label={t("missingPrice")} />
                  <ScenarioToggle testId="input-quality-duplicate-name" checked={duplicateName} onChange={setDuplicateName} label={t("duplicateName")} />
                  <ScenarioToggle testId="input-quality-special-unit" checked={specialUnit} onChange={setSpecialUnit} label={t("specialUnit")} />
                </div>
                {hasActiveScenarios && (
                  <div className="space-y-3" aria-live="polite" data-testid="status-quality-scenarios">
                    {missingPrice && <Warning text={t("warningMissingPrice")} />}
                    {duplicateName && <Warning text={t("warningDuplicate")} />}
                    {specialUnit && <Warning text={t("warningSpecial")} />}
                  </div>
                )}
              </div>
            </details>
          </div>
        </details>

        <details data-testid="disclosure-menu-how-built" className="group/build border border-black/15">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 bg-white px-5 py-5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black md:px-7">
            <span className="font-display text-xl font-bold md:text-2xl">{t("howBuilt")}</span>
            <ChevronDown aria-hidden="true" className="h-5 w-5 shrink-0 transition-transform group-open/build:rotate-180" />
          </summary>
          <div className="space-y-10 border-t border-black/10 p-5 md:p-7">
            <section aria-labelledby="menu-case-scale-heading">
              <SectionHeading id="menu-case-scale-heading" title={t("workbookScale")} />
              <div className="grid grid-cols-2 gap-px border border-black/10 bg-black/10 lg:grid-cols-4">
                <Metric value="10" label={t("metricSheets")} />
                <Metric value="5,789" label={t("metricFormulas")} />
                <Metric value="1,131" label={t("metricQuotes")} />
                <Metric value="316" label={t("metricRecipes")} note={t("rowCount")} />
              </div>
            </section>

            <section aria-labelledby="menu-case-formula-heading">
              <SectionHeading id="menu-case-formula-heading" title={t("formulaSpotlight")} subtitle={t("formulaSourceNote")} />
              <div className="grid gap-4 lg:grid-cols-2">
                <div className="border-t-4 border-black bg-[#f7f7f7] p-5 md:p-6">
                  <p className="font-mono text-sm leading-6 text-[#555]">{t("menuFormulaLabel")}</p>
                  <code className="mt-3 block break-all border border-black/10 bg-white px-4 py-3 font-mono text-base leading-7">=G4*$C$2/500</code>
                  <p className="mt-3 text-base font-semibold leading-7">{t("formulaResult")}</p>
                  <p className="mt-1 text-base leading-7 text-[#555]">{t("costExample")}</p>
                </div>
                <div className="border-t-4 border-primary bg-black p-5 text-white md:p-6">
                  <p className="font-mono text-sm leading-6 text-white/75">{t("recipeFormulaLabel")}</p>
                  <code className="mt-3 block break-all border border-white/15 bg-white/5 px-4 py-4 font-mono text-base leading-7 text-primary">
                    {"=VLOOKUP($H2,'6菜单库'!$C:$Q,2,0)"}
                  </code>
                  <p className="mt-4 max-w-lg text-base leading-7 text-white/75">
                    {language === "en"
                      ? "A source lookup pattern connecting a selected dish to its maintained recipe reference."
                      : "原工作簿中的查询逻辑，将选定菜品连接到维护中的菜谱参考数据。"}
                  </p>
                </div>
              </div>
              <div className="mt-4 grid gap-2 md:grid-cols-3">
                <code className="break-words border border-black/10 bg-[#f7f7f7] p-4 text-sm leading-6">grams per serving × applicable diners ÷ 500 = jin</code>
                <code className="break-words border border-black/10 bg-[#f7f7f7] p-4 text-sm leading-6">jin × quoted price per jin = estimated cost</code>
                <code className="break-words border border-black/10 bg-[#f7f7f7] p-4 text-sm leading-6">A count / B count / A + B shared count</code>
              </div>
              <p className="mt-3 text-base leading-7 text-[#666]">{t("formulaNote")}</p>
            </section>

            <section aria-labelledby="menu-case-architecture-heading">
              <SectionHeading id="menu-case-architecture-heading" title={t("architecture")} subtitle={t("architectureIntro")} />
              <div className="space-y-6">
                {groupedSheets.map((group) => (
                  <div key={group}>
                    <h4 className="mb-3 font-mono text-sm leading-6 text-[#666]">{groupLabels[group]}</h4>
                    <div className="grid gap-2 sm:grid-cols-2 xl:grid-cols-3">
                      {sheets.filter((sheet) => sheet.group === group).map((sheet) => (
                        <button
                          key={sheet.id}
                          type="button"
                          data-testid={`button-sheet-${sheet.id}`}
                          aria-pressed={selectedSheet === sheet.id}
                          onClick={() => setSelectedSheet(sheet.id)}
                          className={`min-h-14 border px-4 py-3 text-left text-base leading-6 transition-colors ${
                            selectedSheet === sheet.id
                              ? "border-black bg-black text-white"
                              : "border-black/15 bg-white text-black hover:border-black"
                          }`}
                        >
                          <span className="font-medium">{sheet.names[language]}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-6 border border-black/15">
                <div className="flex flex-wrap items-start justify-between gap-3 border-b border-black/10 bg-[#f7f7f7] px-5 py-4">
                  <h4 className="font-display text-xl font-bold">{selectedSheetData.names[language]}</h4>
                  <span className="text-sm leading-6 text-[#666]">{groupLabels[selectedSheetData.group]}</span>
                </div>
                <div className="grid gap-5 p-5 md:grid-cols-2">
                  <InfoBlock title={t("purpose")} body={selectedSheetData.purpose[language]} />
                  <InfoBlock title={t("dependencies")} body={selectedSheetData.dependencies[language]} />
                </div>
                <div className="px-5 pb-5">
                  <p className="mb-3 text-sm leading-6 text-[#666]">{t("sample")}</p>
                  <div className="max-w-full overflow-x-auto border border-black/10">
                    <table className="w-full min-w-[420px] border-collapse text-left text-sm leading-6">
                      <thead className="bg-black text-white">
                        <tr>{selectedSheetData.headers[language].map((header) => <th key={header} className="px-3 py-3 font-mono font-normal">{header}</th>)}</tr>
                      </thead>
                      <tbody>
                        <tr>{selectedSheetData.row[language].map((cell, index) => <td key={`${selectedSheetData.id}-cell-${index}`} className="border-t border-black/10 px-3 py-3 text-[#444]">{cell}</td>)}</tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </section>

            <section aria-labelledby="menu-case-decisions-heading">
              <SectionHeading id="menu-case-decisions-heading" title={t("design")} subtitle={t("designIntro")} />
              <div className="grid gap-7 lg:grid-cols-2">
                <div>
                  <h4 className="mb-4 font-display text-xl font-bold">{t("decisionTitle")}</h4>
                  <ol className="space-y-3">
                    {(copy.decisions as string[]).map((decision, index) => (
                      <li key={decision} className="flex gap-3 border-b border-black/10 pb-4 text-base leading-7 text-[#444]">
                        <span className="font-mono text-sm text-[#888]">0{index + 1}</span><span>{decision}</span>
                      </li>
                    ))}
                  </ol>
                </div>
                <div>
                  <h4 className="mb-4 font-display text-xl font-bold">{t("maintenance")}</h4>
                  <ol className="space-y-2">
                    {(copy.maintenanceSteps as string[]).map((step, index) => (
                      <li key={step} className="flex gap-3 border border-black/10 px-4 py-4 text-base leading-7">
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center bg-primary font-mono text-xs text-black">0{index + 1}</span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            </section>
          </div>
        </details>
      </div>

      {enlargedEvidence && (
        <EvidenceLightbox
          key={enlargedEvidence.src}
          item={enlargedEvidence}
          lang={language}
          copy={copy}
          onClose={() => setEnlargedEvidence(null)}
        />
      )}
    </div>
  );
}

function WorkbookEvidenceGallery({
  lang,
  copy,
  items,
  onEnlarge,
}: {
  lang: Language;
  copy: Record<string, any>;
  items: WorkbookEvidenceItem[];
  onEnlarge: (item: WorkbookEvidenceItem) => void;
}) {
  const [featuredIndex, setFeaturedIndex] = useState(0);
  const featured = items[featuredIndex] ?? items[0];

  return (
    <section aria-labelledby="menu-case-evidence-heading" className="mt-8 md:mt-10">
      <div className="mb-4 flex flex-wrap items-baseline justify-between gap-3">
        <h3 id="menu-case-evidence-heading" className="font-display text-2xl font-bold">{copy.evidenceTitle}</h3>
        {items.length > 0 && <p className="max-w-3xl text-base leading-7 text-[#555]">{copy.evidenceIntro}</p>}
      </div>

      {featured ? (
        <div>
          <figure className="min-w-0">
            <button
              type="button"
              onClick={() => onEnlarge(featured)}
              aria-label={`${copy.enlargeImage}: ${featured.alt[lang]}`}
              className="group relative block w-full overflow-hidden border border-black/15 bg-[#f5f5f5] text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
            >
              <img
                src={workbookEvidenceSrc(featured, lang)}
                alt={featured.alt[lang]}
                loading="eager"
                className="h-auto max-h-[55vh] w-full object-contain p-3 transition-transform duration-300 group-hover:scale-[1.005]"
              />
              <span className="absolute bottom-3 right-3 inline-flex items-center gap-2 bg-black/90 px-3 py-2 font-mono text-xs text-white shadow-sm">
                <ZoomIn aria-hidden="true" className="h-4 w-4 text-primary" />
                <span>{copy.enlargeLabel}</span>
              </span>
            </button>
            <figcaption className="border-x border-b border-black/10 px-4 py-4">
              <p className="text-base font-semibold leading-6">{featured.caption[lang]}</p>
              <p className="mt-2 max-w-3xl text-base leading-7 text-[#555]">{featured.contribution[lang]}</p>
            </figcaption>
          </figure>

        </div>
      ) : (
        <div className="grid min-h-40 place-content-center border border-dashed border-black/20 bg-[#f7f7f7] px-6 py-8 text-center">
          <p className="font-display text-xl font-bold">{copy.evidencePending}</p>
          <p className="mx-auto mt-2 max-w-xl text-base leading-7 text-[#555]">{copy.evidencePendingDetail}</p>
        </div>
      )}

      {items.length > 0 && (
        <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {items.map((item, index) => (
            <button
              key={item.src}
              type="button"
              onClick={() => setFeaturedIndex(index)}
              aria-pressed={index === featuredIndex}
              className={`grid min-w-0 grid-cols-[5rem_1fr] items-center gap-3 border p-2 text-left transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black ${
                index === featuredIndex ? "border-black bg-[#f7f7f7]" : "border-black/10 hover:border-black/50"
              }`}
            >
              <img src={workbookEvidenceSrc(item, lang)} alt="" loading="lazy" className="h-14 w-20 bg-[#f5f5f5] object-contain" />
              <span className="min-w-0">
                <span className="block font-mono text-[10px] tracking-wider text-[#777]">0{index + 1}</span>
                <span className="mt-1 block text-sm font-medium leading-5">{item.caption[lang]}</span>
              </span>
            </button>
          ))}
        </div>
      )}
    </section>
  );
}

function EvidenceLightbox({
  item,
  lang,
  copy,
  onClose,
}: {
  item: WorkbookEvidenceItem;
  lang: Language;
  copy: Record<string, any>;
  onClose: () => void;
}) {
  const [scale, setScale] = useState(1);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const dragOrigin = useRef<{ pointerId: number; x: number; y: number; offsetX: number; offsetY: number } | null>(null);

  const zoomTo = (nextScale: number) => {
    const next = Math.min(12, Math.max(1, nextScale));
    setScale(next);
    if (next === 1) setOffset({ x: 0, y: 0 });
  };

  useEffect(() => {
    const handleKeys = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "+" || event.key === "=") {
        event.preventDefault();
        setScale((current) => nextEvidenceZoom(current, 1));
      }
      if (event.key === "-") {
        event.preventDefault();
        setScale((current) => {
          const next = nextEvidenceZoom(current, -1);
          if (next === 1) setOffset({ x: 0, y: 0 });
          return next;
        });
      }
      if (event.key === "0") zoomTo(1);
    };
    window.addEventListener("keydown", handleKeys);
    return () => window.removeEventListener("keydown", handleKeys);
  }, [onClose]);

  const startPan = (event: React.PointerEvent<HTMLDivElement>) => {
    if (scale <= 1) return;
    event.preventDefault();
    event.currentTarget.setPointerCapture(event.pointerId);
    dragOrigin.current = {
      pointerId: event.pointerId,
      x: event.clientX,
      y: event.clientY,
      offsetX: offset.x,
      offsetY: offset.y,
    };
    setIsDragging(true);
  };
  const movePan = (event: React.PointerEvent<HTMLDivElement>) => {
    const origin = dragOrigin.current;
    if (!origin || origin.pointerId !== event.pointerId) return;
    setOffset({
      x: origin.offsetX + event.clientX - origin.x,
      y: origin.offsetY + event.clientY - origin.y,
    });
  };
  const endPan = () => {
    dragOrigin.current = null;
    setIsDragging(false);
  };
  const zoomByWheel = (event: React.WheelEvent<HTMLDivElement>) => {
    event.preventDefault();
    zoomTo(scale + (event.deltaY < 0 ? 0.5 : -0.5));
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="menu-case-lightbox-title"
      className="fixed inset-0 z-[70] flex items-center justify-center bg-black/95 p-3 md:p-8"
      onClick={onClose}
    >
      <div className="flex max-h-full w-full max-w-[1600px] flex-col gap-3" onClick={(event) => event.stopPropagation()}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => zoomTo(nextEvidenceZoom(scale, -1))}
              disabled={scale <= 1}
              aria-label={copy.zoomOut}
              className="h-10 w-10 border border-white/40 font-mono text-lg text-white hover:border-primary hover:text-primary disabled:opacity-35"
            >
              −
            </button>
            <span aria-live="polite" className="min-w-14 text-center font-mono text-xs text-white/80">{Math.round(scale * 100)}%</span>
            <button
              type="button"
              onClick={() => zoomTo(nextEvidenceZoom(scale, 1))}
              disabled={scale >= 12}
              aria-label={copy.zoomIn}
              className="h-10 w-10 border border-white/40 font-mono text-lg text-white hover:border-primary hover:text-primary disabled:opacity-35"
            >
              +
            </button>
            <button
              type="button"
              onClick={() => zoomTo(1)}
              className="min-h-10 border border-white/40 px-3 font-mono text-xs text-white hover:border-primary hover:text-primary"
            >
              {copy.resetZoom}
            </button>
          </div>
          <button
            type="button"
            autoFocus
            onClick={onClose}
            className="min-h-10 border border-white/40 px-4 font-mono text-sm text-white hover:border-primary hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
          >
            {copy.closeImage}
          </button>
        </div>

        <div
          className={`flex min-h-0 flex-1 items-center justify-center overflow-hidden bg-black/40 ${
            scale > 1
              ? `touch-none ${isDragging ? "cursor-grabbing" : "cursor-grab"}`
              : "touch-pan-y cursor-zoom-in"
          }`}
          onWheel={zoomByWheel}
          onPointerDown={startPan}
          onPointerMove={movePan}
          onPointerUp={endPan}
          onPointerCancel={endPan}
        >
          <img
            src={workbookEvidenceSrc(item, lang)}
            alt={item.alt[lang]}
            draggable={false}
            className="max-h-[72vh] max-w-full select-none object-contain"
            style={{
              transform: `translate(${offset.x}px, ${offset.y}px) scale(${scale})`,
              transformOrigin: "center",
            }}
          />
        </div>
        <div className="mx-auto w-full max-w-5xl text-white">
          <p id="menu-case-lightbox-title" className="text-base font-semibold leading-6">{item.caption[lang]}</p>
          <p className="mt-1 text-base leading-7 text-white/75">{item.contribution[lang]}</p>
        </div>
      </div>
    </div>
  );
}

function SectionHeading({ id, title, subtitle }: { id: string; title: string; subtitle?: string }) {
  return (
    <div className="mb-7 border-t-4 border-black pt-5">
      <h3 id={id} className="font-display text-3xl font-bold tracking-tight">{title}</h3>
      {subtitle && <p className="mt-3 max-w-3xl text-base leading-7 text-[#555]">{subtitle}</p>}
    </div>
  );
}

function InfoBlock({ title, body }: { title: string; body: string }) {
  return (
    <div>
      <h4 className="mb-2 text-sm font-semibold leading-6 text-[#555]">{title}</h4>
      <p className="max-w-3xl text-base leading-7 text-[#333]">{body}</p>
    </div>
  );
}

function ImpactStatement({ title, body }: { title: string; body: string }) {
  return (
    <div className="border-l-4 border-black bg-[#f7f7f7] p-5">
      <h4 className="mb-2 text-sm font-semibold leading-6 text-[#555]">{title}</h4>
      <p className="text-base leading-7 text-[#333]">{body}</p>
    </div>
  );
}

function Metric({ value, label, note }: { value: string; label: string; note?: string }) {
  return (
    <div className="min-w-0 bg-white p-4 md:p-3">
      <p className="font-display text-2xl font-bold">{value}</p>
      <p className="mt-1 break-words text-sm leading-6 text-[#555]">{label}</p>
      {note && <p className="mt-1 text-sm leading-6 text-[#777]">{note}</p>}
    </div>
  );
}

function NumberInput({ label, value, testId, suffix, onChange }: { label: string; value: number; testId: string; suffix: string; onChange: (value: string) => void }) {
  return (
    <label className="block border border-black/15 p-4">
      <span className="mb-2 block text-base font-medium leading-6 text-[#555]">{label}</span>
      <span className="flex items-center gap-3">
        <input type="number" min={0} step={1} inputMode="numeric" value={value} onChange={(event) => onChange(event.currentTarget.value)} data-testid={testId} className="min-w-0 flex-1 border border-black/20 bg-white px-3 py-3 text-lg font-medium outline-none focus:border-black" />
        <span className="text-base leading-6 text-[#666]">{suffix}</span>
      </span>
    </label>
  );
}

function SummaryCard({ title, value, status }: { title: string; value: string; status?: string }) {
  return <div className="min-w-0 border border-black/10 p-4" data-testid="summary-demo-cost">
    <p className="text-sm font-medium leading-6 text-[#555]">{title}</p>
    <p className="mt-2 break-words font-display text-2xl font-bold">{value}</p>
    {status && <p className="mt-2 text-sm leading-6 text-[#777]">{status}</p>}
  </div>;
}

function OutputPanel({ title, index, children }: { title: string; index: string; children: React.ReactNode }) {
  return (
    <div className="min-w-0 border border-black/15">
      <div className="flex flex-wrap items-center gap-3 border-b border-black/10 bg-[#f7f7f7] px-4 py-3">
        <span className="font-mono text-xs text-[#888]">{index}</span><h4 className="font-display text-xl font-bold">{title}</h4>
      </div>
      <div className="p-4">{children}</div>
    </div>
  );
}

function OutputTotal({ label, value, status }: { label: string; value: string; status: string }) {
  return <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-black/10 pt-3 text-base leading-7"><span>{label}</span><span className="font-bold">{value} · {status}</span></div>;
}

function PublicMenuRow({ lang, copy, meal, dish, ingredients, grams, diners, cost, duplicate = false }: { lang: Language; copy: Record<string, any>; meal: string; dish: string; ingredients: string[]; grams: number; diners: number; cost: number | null; duplicate?: boolean }) {
  return (
    <tr className={duplicate ? "bg-amber-50" : ""} data-testid={`row-public-menu-${meal}`}>
      <td className="border-t border-black/10 px-3 py-3">{meal}</td>
      <td className="border-t border-black/10 px-3 py-3">{dish}{duplicate && <span className="ml-2 font-mono text-[9px] text-amber-800">{copy.duplicate}</span>}</td>
      <td className="border-t border-black/10 px-3 py-3">{ingredients.join(" · ")}</td>
      <td className="border-t border-black/10 px-3 py-3">{grams} {copy.grams}</td>
      <td className="border-t border-black/10 px-3 py-3">{diners}</td>
      <td className="border-t border-black/10 px-3 py-3">{formatMoney(cost, lang, copy)}</td>
    </tr>
  );
}

function ScenarioToggle({ testId, checked, onChange, label }: { testId: string; checked: boolean; onChange: (checked: boolean) => void; label: string }) {
  return (
    <label className="flex min-h-20 cursor-pointer items-start gap-3 border border-black/15 p-4 transition-colors hover:border-black">
      <input type="checkbox" checked={checked} onChange={(event) => onChange(event.currentTarget.checked)} data-testid={testId} className="mt-1 h-4 w-4 accent-black" />
      <span className="text-base leading-7">{label}</span>
    </label>
  );
}

function Warning({ text }: { text: string }) {
  return <p className="max-w-3xl border-l-4 border-amber-500 bg-amber-50 p-4 text-base leading-7 text-amber-950">{text}</p>;
}

function demoSharedPerPersonCost(calculation: ReturnType<typeof calculateMenuDemo>) {
  const cabbage = calculation.rows.find((row) => row.key === "cabbage");
  if (!cabbage || !cabbage.unitVerified || !cabbage.priceAvailable) return null;
  return (cabbage.gramsPerServing / 500) * cabbage.pricePerJin;
}
