// 商品詳細ページと注文メモページで共通して使う、データと料金計算

// -------------------------
// 料金の設定
// -------------------------

// スープと中太春雨の基本料金
export const BASE_PRICE = 620;

// 具材の値段（1gあたり）
export const PRICE_PER_GRAM = 3.1;

// 追加トッピングの値段（1つあたり）
export const TOPPING_PRICE = 150;

// 辛さ：4辛から1段階上がるごとに＋88円
export const SPICY_STEP_PRICE = 88;

// グラムで選ぶ具材の増減幅
export const GRAM_STEP = 5;

// -------------------------
// スープ・辛さ・麺
// -------------------------

export const soups = ["麻辣湯", "胡麻坦々", "トムヤムクン", "酸辣湯", "豆乳", "極薬膳", "強壮油"];

// 0辛〜10辛
export const spicinessLevels = Array.from({ length: 11 }, (_, i) => i);

export const noodles = ["中太春雨", "太帯春雨", "中華麺", "こんにゃく麺", "海藻麺"];

// 麻辣湯以外のスープは＋150円
export const soupPriceOf = (soup: string) => (soup === "麻辣湯" ? 0 : 150);

// 0〜3辛は0円、4辛で＋88円、5辛で＋176円 …
export const spicyPriceOf = (level: number) => Math.max(0, level - 3) * SPICY_STEP_PRICE;

// 中太春雨・太帯春雨以外の麺は＋150円
export const noodlePriceOf = (noodle: string) =>
  noodle === "中太春雨" || noodle === "太帯春雨" ? 0 : 150;

// -------------------------
// 具材
// -------------------------

export type Ingredient = {
  name: string;
  group: "練り物" | "きのこ" | "野菜" | "その他具材";
  grams: number; // 個数で選ぶ具材：1つ分の重さ ／ グラムで選ぶ具材：最初のグラム数
  unit?: string; // 個数で選ぶ具材だけ（「個」「本」など）
};

// 小見出しの順番
export const INGREDIENT_GROUPS = ["練り物", "きのこ", "野菜", "その他具材"] as const;

export const ingredientList: Ingredient[] = [
  // 練り物
  { name: "魚卵団子", group: "練り物", grams: 20, unit: "個" },
  { name: "翡翠餃子", group: "練り物", grams: 20, unit: "個" },
  { name: "肉入りワンタン", group: "練り物", grams: 6.6, unit: "個" },
  { name: "水餃子", group: "練り物", grams: 20, unit: "個" },
  { name: "もち米焼売", group: "練り物", grams: 30, unit: "個" },
  { name: "小籠包", group: "練り物", grams: 30, unit: "個" },
  { name: "軟骨入り団子", group: "練り物", grams: 30, unit: "個" },
  { name: "チーズトッポギ", group: "練り物", grams: 16, unit: "個" },
  { name: "えび団子", group: "練り物", grams: 14, unit: "個" },
  { name: "ソーセージ", group: "練り物", grams: 20, unit: "本" },
  { name: "がんもどき", group: "練り物", grams: 10, unit: "個" },
  { name: "高野豆腐", group: "練り物", grams: 32, unit: "個" },
  { name: "鴨団子", group: "練り物", grams: 10, unit: "個" },

  // きのこ
  { name: "白きくらげ", group: "きのこ", grams: 30 },
  { name: "黒きくらげ", group: "きのこ", grams: 30 },
  { name: "白えのき", group: "きのこ", grams: 30 },
  { name: "舞茸", group: "きのこ", grams: 30 },
  { name: "しめじ", group: "きのこ", grams: 30 },
  { name: "ふくろだけ", group: "きのこ", grams: 7, unit: "個" },

  // 野菜
  { name: "オレンジ白菜", group: "野菜", grams: 90 },
  { name: "ちぢみほうれん草", group: "野菜", grams: 30 },
  { name: "玉ねぎ", group: "野菜", grams: 60 },
  { name: "長ネギ", group: "野菜", grams: 30 },
  { name: "レンコン", group: "野菜", grams: 18, unit: "枚" },
  { name: "アスパラガス", group: "野菜", grams: 20, unit: "本" },
  { name: "にんにくの芽", group: "野菜", grams: 30 },
  { name: "ニラ", group: "野菜", grams: 20 },
  { name: "豆苗", group: "野菜", grams: 30 },
  { name: "小松菜", group: "野菜", grams: 30 },
  { name: "チンゲン菜", group: "野菜", grams: 30 },
  { name: "もやし", group: "野菜", grams: 90 },
  { name: "白菜", group: "野菜", grams: 90 },
  { name: "ミニトマト", group: "野菜", grams: 15, unit: "個" },
  { name: "ヤングコーン", group: "野菜", grams: 10, unit: "本" },
  { name: "やまくらげ", group: "野菜", grams: 10 },
  { name: "カリフラワー", group: "野菜", grams: 30 },
  { name: "パプリカ", group: "野菜", grams: 30 },
  { name: "さつまいも", group: "野菜", grams: 20, unit: "切れ" },

  // その他具材
  { name: "うずら", group: "その他具材", grams: 9, unit: "個" },
  { name: "かにかま", group: "その他具材", grams: 10, unit: "本" },
  { name: "厚焼き玉子", group: "その他具材", grams: 25, unit: "切れ" },
  { name: "ブンモジャ", group: "その他具材", grams: 17, unit: "個" },
  { name: "湯葉", group: "その他具材", grams: 40 },
];

// 追加トッピング（1つ150円）
export const toppingList = [
  "豚肉",
  "牛肉",
  "羊肉",
  "鶏肉",
  "えび",
  "いか",
  "ほたて",
  "あさり",
  "モッツァレラチーズ",
  "半熟味玉",
  "生卵",
  "フータマ",
  "パクチー",
  "豆腐",
  "納豆",
  "めかぶ",
  "高菜",
  "肉味噌",
];

// -------------------------
// 注文内容
// -------------------------

export type Order = {
  soup: string;
  spiciness: number;
  noodle: string;
  ingredientAmounts: Record<string, number>; // { 具材名: 個数 または グラム数 }
  toppingCounts: Record<string, number>; // { トッピング名: 個数 }
};

export const DEFAULT_ORDER: Order = {
  soup: "麻辣湯",
  spiciness: 1,
  noodle: "中太春雨",
  ingredientAmounts: {},
  toppingCounts: {},
};

// その具材の重さ（g）
export const gramsOf = (item: Ingredient, amount: number) =>
  item.unit ? amount * item.grams : Math.max(item.grams, amount);

// 具材の量の表示（「2個」「90g」）
export const amountLabelOf = (item: Ingredient, amount: number) =>
  item.unit ? `${amount}${item.unit}` : `${gramsOf(item, amount)}g`;

// 料金をまとめて計算する
export const calcOrder = (order: Order) => {
  const soupPrice = soupPriceOf(order.soup);
  const spicinessPrice = spicyPriceOf(order.spiciness);
  const noodlePrice = noodlePriceOf(order.noodle);

  // 選んだ具材
  const selectedIngredients = ingredientList.filter(
    (item) => order.ingredientAmounts[item.name] !== undefined
  );

  // 具材の合計グラム数（小数第1位まで）
  const totalGrams =
    Math.round(
      selectedIngredients.reduce(
        (sum, item) => sum + gramsOf(item, order.ingredientAmounts[item.name]),
        0
      ) * 10
    ) / 10;

  const ingredientPrice = Math.round(totalGrams * PRICE_PER_GRAM);

  // 選んだ追加トッピング
  const selectedToppings = toppingList.filter((name) => (order.toppingCounts[name] ?? 0) > 0);
  const toppingTotalCount = selectedToppings.reduce(
    (sum, name) => sum + order.toppingCounts[name],
    0
  );
  const toppingPrice = toppingTotalCount * TOPPING_PRICE;

  const totalPrice =
    BASE_PRICE + soupPrice + spicinessPrice + noodlePrice + ingredientPrice + toppingPrice;

  return {
    soupPrice,
    spicinessPrice,
    noodlePrice,
    selectedIngredients,
    totalGrams,
    ingredientPrice,
    selectedToppings,
    toppingTotalCount,
    toppingPrice,
    totalPrice,
  };
};

// -------------------------
// 注文内容 ⇔ URL
// 例：/order-sheet?soup=麻辣湯&spicy=3&noodle=中太春雨&ing=白菜:90,魚卵:2&top=豚肉:1
// -------------------------

const mapToText = (map: Record<string, number>) =>
  Object.entries(map)
    .map(([name, value]) => `${name}:${value}`)
    .join(",");

const textToMap = (text: string | null) => {
  const map: Record<string, number> = {};
  if (!text) return map;
  for (const pair of text.split(",")) {
    const [name, value] = pair.split(":");
    const num = Number(value);
    if (name && num > 0) map[name] = num;
  }
  return map;
};

export const orderToQuery = (order: Order) =>
  new URLSearchParams({
    soup: order.soup,
    spicy: String(order.spiciness),
    noodle: order.noodle,
    ing: mapToText(order.ingredientAmounts),
    top: mapToText(order.toppingCounts),
  }).toString();

export const queryToOrder = (query: string): Order => {
  const params = new URLSearchParams(query);
  const spicy = params.has("spicy") ? Number(params.get("spicy")) : NaN;

  return {
    soup: params.get("soup") || DEFAULT_ORDER.soup,
    spiciness: Number.isInteger(spicy) && spicy >= 0 && spicy <= 10 ? spicy : DEFAULT_ORDER.spiciness,
    noodle: params.get("noodle") || DEFAULT_ORDER.noodle,
    ingredientAmounts: textToMap(params.get("ing")),
    toppingCounts: textToMap(params.get("top")),
  };
};
