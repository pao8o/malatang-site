"use client";

import { useEffect, useState, type ReactNode } from "react";
import {
  BASE_PRICE,
  DEFAULT_ORDER,
  GRAM_STEP,
  INGREDIENT_GROUPS,
  PRICE_PER_GRAM,
  SPICY_STEP_PRICE,
  TOPPING_PRICE,
  amountLabelOf,
  calcOrder,
  ingredientList,
  noodles,
  orderToQuery,
  soups,
  spicinessLevels,
  toppingList,
  type Ingredient,
  type Order,
} from "../malatang-data";

// 選んだ内容をブラウザに保存しておく名前（戻ってきても消えないようにする）
const STORAGE_KEY = "malatang-order";

// ＋／− の小さいボタン
function StepButton({
  onClick,
  disabled,
  children,
}: {
  onClick: () => void;
  disabled?: boolean;
  children: ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className="h-8 w-8 shrink-0 rounded-full bg-white font-bold text-red-600 shadow-sm transition hover:bg-red-100 disabled:cursor-not-allowed disabled:text-gray-300 disabled:hover:bg-white"
    >
      {children}
    </button>
  );
}

export default function ProductsPage() {
  // スープ
  const [soup, setSoup] = useState(DEFAULT_ORDER.soup);

  // 辛さ（数字で持つ）
  const [spiciness, setSpiciness] = useState(DEFAULT_ORDER.spiciness);

  // 麺
  const [noodle, setNoodle] = useState(DEFAULT_ORDER.noodle);

  // 具材：{ 具材名: 個数 または グラム数 }
  const [ingredientAmounts, setIngredientAmounts] = useState<Record<string, number>>({});

  // 追加トッピング：{ トッピング名: 個数 }
  const [toppingCounts, setToppingCounts] = useState<Record<string, number>>({});

  // 保存した内容を読み込み終わったか
  const [loaded, setLoaded] = useState(false);

  const order: Order = { soup, spiciness, noodle, ingredientAmounts, toppingCounts };

  // -------------------------
  // 前回選んだ内容を復元・保存
  // -------------------------

  // ページを開いたとき：保存してある内容を読み込む
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const data = JSON.parse(saved) as Order;
        setSoup(data.soup ?? DEFAULT_ORDER.soup);
        setSpiciness(data.spiciness ?? DEFAULT_ORDER.spiciness);
        setNoodle(data.noodle ?? DEFAULT_ORDER.noodle);
        setIngredientAmounts(data.ingredientAmounts ?? {});
        setToppingCounts(data.toppingCounts ?? {});
      }
    } catch {
      // 読み込めなかったときは初期状態のまま
    }
    setLoaded(true);
  }, []);

  // 選んだ内容が変わるたびに保存する
  useEffect(() => {
    if (!loaded) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(order));
    } catch {
      // 保存できなくても画面はそのまま使える
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [loaded, soup, spiciness, noodle, ingredientAmounts, toppingCounts]);

  // -------------------------
  // 具材の操作
  // -------------------------

  // 具材を外す
  const removeIngredient = (name: string) => {
    const next = { ...ingredientAmounts };
    delete next[name];
    setIngredientAmounts(next);
  };

  // 具材を選ぶ・外す（選んだときは 1つ／最初のグラム数 から始まる）
  const toggleIngredient = (item: Ingredient) => {
    if (ingredientAmounts[item.name] !== undefined) {
      removeIngredient(item.name);
    } else {
      setIngredientAmounts({
        ...ingredientAmounts,
        [item.name]: item.unit ? 1 : item.grams,
      });
    }
  };

  // 個数を増やす・減らす（0になったら外す）
  const changeCount = (item: Ingredient, diff: number) => {
    const next = (ingredientAmounts[item.name] ?? 0) + diff;
    if (next <= 0) {
      removeIngredient(item.name);
    } else {
      setIngredientAmounts({ ...ingredientAmounts, [item.name]: next });
    }
  };

  // グラム数を変える
  const changeGrams = (item: Ingredient, grams: number) => {
    setIngredientAmounts({ ...ingredientAmounts, [item.name]: grams });
  };

  // 入力欄から離れたとき、最初のグラム数より少なければ戻す
  const fixGrams = (item: Ingredient) => {
    const value = Math.round(ingredientAmounts[item.name] ?? 0);
    changeGrams(item, Math.max(item.grams, value));
  };

  // -------------------------
  // 追加トッピングの操作
  // -------------------------

  const changeTopping = (name: string, diff: number) => {
    const next = (toppingCounts[name] ?? 0) + diff;
    const counts = { ...toppingCounts };
    if (next <= 0) {
      delete counts[name];
    } else {
      counts[name] = next;
    }
    setToppingCounts(counts);
  };

  // 選択を初期状態に戻す
  const handleClear = () => {
    setSoup(DEFAULT_ORDER.soup);
    setSpiciness(DEFAULT_ORDER.spiciness);
    setNoodle(DEFAULT_ORDER.noodle);
    setIngredientAmounts({});
    setToppingCounts({});
  };

  // 注文メモを別タブで開く
  const openOrderSheet = () => {
    window.open(`/order-sheet?${orderToQuery(order)}`, "_blank");
  };

  // -------------------------
  // 料金計算
  // -------------------------

  const {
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
  } = calcOrder(order);

  // 表示用の文章
  const ingredientText =
    selectedIngredients.length > 0
      ? selectedIngredients
          .map((item) => `${item.name} ${amountLabelOf(item, ingredientAmounts[item.name])}`)
          .join("、")
      : "なし";

  const toppingText =
    selectedToppings.length > 0
      ? selectedToppings.map((name) => `${name} ×${toppingCounts[name]}`).join("、")
      : "なし";

  return (
    <main className="min-h-screen bg-orange-50 text-gray-800">
      <section className="mx-auto max-w-5xl px-6 py-20">

        {/* ページタイトル */}
        <h1 className="text-4xl font-bold text-red-700">
          商品詳細
        </h1>

        <p className="mt-4 text-lg">
          自分好みの麻辣湯を作ってみよう♩
        </p>

        {/* スープ */}
        <div className="mt-10 rounded-2xl bg-white p-8 shadow">
          <h2 className="text-2xl font-bold">
            ① スープを選択
          </h2>

          <div className="mt-5 flex flex-wrap gap-4">
            {soups.map((soupName) => (
              <button
                key={soupName}
                onClick={() => setSoup(soupName)}
                className={`rounded-xl px-6 py-3 font-bold ${
                  soup === soupName
                    ? "bg-red-600 text-white"
                    : "bg-gray-100 hover:bg-gray-200"
                }`}
              >
                {soupName}
              </button>
            ))}
          </div>

          <p className="mt-4">
            選択中：<strong>{soup}</strong>
          </p>

          <p className="mt-2 text-gray-600">
            {soup === "麻辣湯"
              ? "追加料金なし"
              : "＋150円"}
          </p>
        </div>

        {/* 辛さ */}
        <div className="mt-6 rounded-2xl bg-white p-8 shadow">
          <h2 className="text-2xl font-bold">
            ② 辛さを選択
          </h2>

          <p className="mt-2 text-gray-600">
            ※3辛までは追加料金なし。4辛から1段階ごとに＋{SPICY_STEP_PRICE}円です。
          </p>

          <div className="mt-5 flex flex-wrap gap-3">
            {spicinessLevels.map((level) => (
              <button
                key={level}
                onClick={() => setSpiciness(level)}
                className={`rounded-xl px-4 py-3 font-bold ${
                  spiciness === level
                    ? "bg-red-600 text-white"
                    : "bg-gray-100 hover:bg-gray-200"
                }`}
              >
                {level}辛
              </button>
            ))}
          </div>

          <p className="mt-4">
            選択中：<strong>{spiciness}辛</strong>
          </p>

          <p className="mt-2 text-gray-600">
            {spicinessPrice === 0
              ? "追加料金なし"
              : `＋${spicinessPrice}円`}
          </p>
        </div>

        {/* 麺 */}
        <div className="mt-6 rounded-2xl bg-white p-8 shadow">
          <h2 className="text-2xl font-bold">
            ③ 麺を選択
          </h2>

          <div className="mt-5 flex flex-wrap gap-4">
            {noodles.map((noodleName) => (
              <button
                key={noodleName}
                onClick={() => setNoodle(noodleName)}
                className={`rounded-xl px-6 py-3 font-bold ${
                  noodle === noodleName
                    ? "bg-red-600 text-white"
                    : "bg-gray-100 hover:bg-gray-200"
                }`}
              >
                {noodleName}
              </button>
            ))}
          </div>

          <p className="mt-4">
            選択中：<strong>{noodle}</strong>
          </p>

          <p className="mt-2 text-gray-600">
            {noodle === "中太春雨" ||
            noodle === "太帯春雨"
              ? "追加料金なし"
              : "＋150円"}
          </p>
        </div>

        {/* 具材・追加トッピング */}
        <div className="mt-6 rounded-2xl bg-white p-8 shadow">
          <h2 className="text-2xl font-bold">
            ④ 具材を選択
          </h2>

          <p className="mt-2 text-gray-600">
            ※具材は重さで計算します（1gあたり{PRICE_PER_GRAM}円）。
          </p>

          {INGREDIENT_GROUPS.map((group) => (
            <div key={group} className="mt-8">
              <h3 className="border-l-4 border-red-600 pl-3 text-lg font-bold">
                {group}
              </h3>

              <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
                {ingredientList
                  .filter((item) => item.group === group)
                  .map((item) => {
                    const amount = ingredientAmounts[item.name];
                    const selected = amount !== undefined;

                    return (
                      <div
                        key={item.name}
                        className={`rounded-xl border-2 p-3 transition ${
                          selected
                            ? "border-red-600 bg-red-50"
                            : "border-transparent bg-gray-100 hover:bg-gray-200"
                        }`}
                      >
                        <button
                          onClick={() => toggleIngredient(item)}
                          className="w-full text-left"
                        >
                          <p className="font-bold">{item.name}</p>
                          <p className="text-xs text-gray-500">
                            {item.unit
                              ? `1${item.unit} ${item.grams}g`
                              : `${item.grams}g〜`}
                          </p>
                        </button>

                        {/* 個数で選ぶ具材 */}
                        {selected && item.unit && (
                          <div className="mt-2 flex items-center justify-between">
                            <StepButton onClick={() => changeCount(item, -1)}>−</StepButton>
                            <span className="font-bold">
                              {amount}
                              {item.unit}
                            </span>
                            <StepButton onClick={() => changeCount(item, 1)}>＋</StepButton>
                          </div>
                        )}

                        {/* グラムで選ぶ具材 */}
                        {selected && !item.unit && (
                          <div className="mt-2 flex items-center gap-1">
                            <StepButton
                              onClick={() =>
                                changeGrams(item, Math.max(item.grams, amount - GRAM_STEP))
                              }
                              disabled={amount <= item.grams}
                            >
                              −
                            </StepButton>
                            <input
                              type="number"
                              min={item.grams}
                              step={GRAM_STEP}
                              value={amount}
                              onChange={(e) => changeGrams(item, Number(e.target.value))}
                              onBlur={() => fixGrams(item)}
                              className="w-full min-w-0 rounded-lg border border-gray-300 bg-white px-1 py-1 text-center"
                            />
                            <span className="text-sm">g</span>
                            <StepButton
                              onClick={() =>
                                changeGrams(item, Math.max(item.grams, amount) + GRAM_STEP)
                              }
                            >
                              ＋
                            </StepButton>
                          </div>
                        )}
                      </div>
                    );
                  })}
              </div>
            </div>
          ))}

          {/* 追加トッピング */}
          <div className="mt-8">
            <h3 className="border-l-4 border-red-600 pl-3 text-lg font-bold">
              追加トッピング
            </h3>

            <p className="mt-2 text-sm text-gray-600">
              ※1つにつき＋{TOPPING_PRICE}円です。
            </p>

            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
              {toppingList.map((name) => {
                const count = toppingCounts[name] ?? 0;
                const selected = count > 0;

                return (
                  <div
                    key={name}
                    className={`rounded-xl border-2 p-3 transition ${
                      selected
                        ? "border-red-600 bg-red-50"
                        : "border-transparent bg-gray-100 hover:bg-gray-200"
                    }`}
                  >
                    <button
                      onClick={() => changeTopping(name, selected ? -count : 1)}
                      className="w-full text-left"
                    >
                      <p className="font-bold">{name}</p>
                      <p className="text-xs text-gray-500">{TOPPING_PRICE}円</p>
                    </button>

                    {selected && (
                      <div className="mt-2 flex items-center justify-between">
                        <StepButton onClick={() => changeTopping(name, -1)}>−</StepButton>
                        <span className="font-bold">{count}つ</span>
                        <StepButton onClick={() => changeTopping(name, 1)}>＋</StepButton>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-8 border-t pt-4 text-gray-700">
            <p>
              具材：合計 <strong>{totalGrams}g</strong> ／ ＋{ingredientPrice}円
            </p>
            <p className="mt-1">
              追加トッピング：<strong>{toppingTotalCount}つ</strong> ／ ＋{toppingPrice}円
            </p>
          </div>
        </div>

        {/* 結果 */}
        <div className="mt-8 rounded-2xl bg-white p-8 shadow">
          <h2 className="text-3xl font-bold text-red-700">
            あなたの麻辣湯
          </h2>

          <div className="mt-6 space-y-3 text-lg">
            <p>
              スープ：<strong>{soup}</strong>
            </p>

            <p>
              辛さ：<strong>{spiciness}辛</strong>
            </p>

            <p>
              麺：<strong>{noodle}</strong>
            </p>

            <p>
              具材：<strong>{ingredientText}</strong>
            </p>

            <p>
              追加トッピング：<strong>{toppingText}</strong>
            </p>
          </div>

          {/* 料金の内訳 */}
          <div className="mt-8 border-t pt-6">
            <h3 className="text-xl font-bold">
              料金の内訳
            </h3>

            <div className="mt-4 space-y-2">
              <p>基本料金：{BASE_PRICE}円</p>
              <p>スープ追加料金：＋{soupPrice}円</p>
              <p>辛さ追加料金：＋{spicinessPrice}円</p>
              <p>麺追加料金：＋{noodlePrice}円</p>
              <p>
                具材料金：＋{ingredientPrice}円
                <span className="ml-2 text-sm text-gray-500">
                  （{totalGrams}g × {PRICE_PER_GRAM}円）
                </span>
              </p>
              <p>
                追加トッピング料金：＋{toppingPrice}円
                <span className="ml-2 text-sm text-gray-500">
                  （{toppingTotalCount}つ × {TOPPING_PRICE}円）
                </span>
              </p>
            </div>
          </div>

          {/* 合計金額 */}
          <div className="mt-8 border-t pt-6">
            <p className="text-xl">
              合計金額（目安）
            </p>

            <p className="mt-2 text-4xl font-bold text-red-600">
              {totalPrice}円
            </p>

            <p className="mt-2 text-sm text-gray-500">
              ※具材の重さは目安です。お店で量る重さによって金額が変わることがあります。
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <button
                onClick={openOrderSheet}
                className="rounded-xl bg-red-600 px-6 py-3 font-bold text-white transition hover:bg-red-700"
              >
                注文メモを開く
              </button>

              <button
                onClick={handleClear}
                className="rounded-xl border-2 border-red-600 px-6 py-3 font-bold text-red-600 transition hover:bg-red-50"
              >
                選択をクリア
              </button>
            </div>

            <p className="mt-3 text-sm text-gray-500">
              ※注文メモは別のタブで開きます。並んでいる間にそのメモを見れば、お店でスムーズに選べます。
            </p>
          </div>
        </div>

      </section>
    </main>
  );
}
