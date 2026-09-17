"use client";

import { useState } from "react";

export default function ProductsPage() {
  // スープ
  const [soup, setSoup] = useState("麻辣湯");

  // 辛さ
  const [spiciness, setSpiciness] = useState("1辛");

  // 麺
  const [noodle, setNoodle] = useState("中太春雨");

  // 具材
  const [ingredients, setIngredients] = useState<string[]>([]);

  // 選択できるスープ
  const soups = ["麻辣湯", "胡麻坦々", "トムヤムクン", "酸辣湯", "豆乳", "極薬膳", "強壮油"];

  // 選択できる辛さ
  const spicinessLevels = ["0辛", "1辛", "2辛", "3辛", "4辛"];

  // 選択できる麺
  const noodles = [
    "中太春雨",
    "太帯春雨",
    "中華麺",
    "こんにゃく麺",
    "海藻麺", 
  ];

  // 選択できる具材
  const ingredientList = [
    "白菜",
    "青梗菜",
    "小松菜",
    "春菊",
    "もやし",
    "豆苗",
    "えのき",
    "舞茸",
    "しめじ",
    "はなびらたけ",
    "霜降りひらたけ",
    "黒きくらげ",
    "白きくらげ",
    "ブンモジャ",
    "玉ねぎ",
    "にら",
    "長ネギ",
    "アスパラガス",
    "湯葉",
    "ヤングコーン",
    "ふくろたけ",
    "うずらの卵",
    "パプリカ",
    "山くらげ",
    "にんにくの芽",
    "さつまいも",
    "高野豆腐",
    "れんこん",
    "揚げパン",
    "かにかま",
    "厚焼き玉子",
    "ミニトマト",
    "ソーセージ",
    "チーズトッポギ",
    "えび団子",
    "軟骨入り団子",
    "がんもどき",
    "生姜入りとり団子",
    "魚卵団子",
    "肉入りワンタン",
    "小籠包",
    "水餃子",
    "翡翠餃子",
    "豚肉",
    "牛肉",
    "ラム肉",
    "とり肉",
    "いか",
    "えび",
    "ほたて",
    "あさり",
    "半熟味玉",
    "生卵",
    "ふーたま",
    "肉味噌",
    "パクチー",
    "モッツァレラチーズ",
    "高菜",
    "めかぶ",
    "納豆",
    "豆腐",
  ];

  // 具材を選択・解除する
  const toggleIngredient = (ingredient: string) => {
    if (ingredients.includes(ingredient)) {
      setIngredients(
        ingredients.filter((item) => item !== ingredient)
      );
    } else {
      setIngredients([...ingredients, ingredient]);
    }
  };

  // 選択を初期状態に戻す
const handleClear = () => {
  setSoup("麻辣湯");
  setSpiciness("1辛");
  setNoodle("中太春雨");
  setIngredients([]);
};

  // -------------------------
  // 料金計算
  // -------------------------

  // スープと中太春雨の基本料金
  const basePrice = 620;

  // 麻辣湯以外のスープは＋150円
  const soupPrice = soup === "麻辣湯" ? 0 : 150;

  // 辛さはすべて＋0円
  const spicinessPrice = 0;

  // 中太春雨・太帯春雨以外の麺は＋150円
  const noodlePrice =
    noodle === "中太春雨" || noodle === "太帯春雨"
      ? 0
      : 150;

  // 具材は1種類につき＋150円
  const ingredientPrice = ingredients.length * 150;

  // 合計金額
  const totalPrice =
    basePrice +
    soupPrice +
    spicinessPrice +
    noodlePrice +
    ingredientPrice;

  return (
    <main className="min-h-screen bg-orange-50 text-gray-800">
      <section className="mx-auto max-w-5xl px-6 py-20">

        {/* ページタイトル */}
        <h1 className="text-4xl font-bold text-red-700">
          商品詳細
        </h1>

        <p className="mt-4 text-lg">
          自分好みの麻辣湯を作ってみよう！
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

          <div className="mt-5 flex flex-wrap gap-4">
            {spicinessLevels.map((level) => (
              <button
                key={level}
                onClick={() => setSpiciness(level)}
                className={`rounded-xl px-6 py-3 font-bold ${
                  spiciness === level
                    ? "bg-red-600 text-white"
                    : "bg-gray-100 hover:bg-gray-200"
                }`}
              >
                {level}
              </button>
            ))}
          </div>

          <p className="mt-4">
            選択中：<strong>{spiciness}</strong>
          </p>

          <p className="mt-2 text-gray-600">
            追加料金なし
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

        {/* 具材 */}
        <div className="mt-6 rounded-2xl bg-white p-8 shadow">
          <h2 className="text-2xl font-bold">
            ④ 具材を選択
          </h2>

          <p className="mt-2 text-gray-600">
            ※具材は複数選択できます。1種類につき＋150円です。
          </p>

          <div className="mt-5 flex flex-wrap gap-4">
            {ingredientList.map((ingredient) => (
              <button
                key={ingredient}
                onClick={() => toggleIngredient(ingredient)}
                className={`rounded-xl px-6 py-3 font-bold ${
                  ingredients.includes(ingredient)
                    ? "bg-red-600 text-white"
                    : "bg-gray-100 hover:bg-gray-200"
                }`}
              >
                {ingredient}
              </button>
            ))}
          </div>

          <p className="mt-4">
            選択中：
            <strong>
              {ingredients.length > 0
                ? ingredients.join("、")
                : "なし"}
            </strong>
          </p>

          <p className="mt-2 text-gray-600">
            具材料金：＋{ingredientPrice}円
          </p>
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
              辛さ：<strong>{spiciness}</strong>
            </p>

            <p>
              麺：<strong>{noodle}</strong>
            </p>

            <p>
              具材：
              <strong>
                {ingredients.length > 0
                  ? ingredients.join("、")
                  : "なし"}
              </strong>
            </p>
          </div>

          {/* 料金の内訳 */}
          <div className="mt-8 border-t pt-6">
            <h3 className="text-xl font-bold">
              料金の内訳
            </h3>

            <div className="mt-4 space-y-2">
              <p>基本料金：620円</p>
              <p>スープ追加料金：＋{soupPrice}円</p>
              <p>辛さ追加料金：＋0円</p>
              <p>麺追加料金：＋{noodlePrice}円</p>
              <p>具材料金：＋{ingredientPrice}円</p>
            </div>
          </div>

          {/* 合計金額 */}
          <div className="mt-8 border-t pt-6">
            <p className="text-xl">
              合計金額
            </p>

            <p className="mt-2 text-4xl font-bold text-red-600">
              {totalPrice}円
            </p>

            <button
  onClick={handleClear}
  className="mt-6 rounded-xl border-2 border-red-600 px-6 py-3 font-bold text-red-600 transition hover:bg-red-50"
>
  選択をクリア
</button>

          </div>
        </div>

      </section>
    </main>
  );
}