"use client";

import { useEffect, useState } from "react";
import {
  BASE_PRICE,
  INGREDIENT_GROUPS,
  PRICE_PER_GRAM,
  TOPPING_PRICE,
  amountLabelOf,
  calcOrder,
  queryToOrder,
  type Order,
} from "../malatang-data";

export default function OrderSheetPage() {
  // URL（?soup=...&ing=...）から読み取った注文内容
  const [order, setOrder] = useState<Order | null>(null);

  // 取った具材のチェック（画面上で付け外しできる）
  const [checked, setChecked] = useState<Record<string, boolean>>({});

  useEffect(() => {
    setOrder(queryToOrder(window.location.search));
  }, []);

  if (!order) {
    return <main className="min-h-screen bg-orange-50" />;
  }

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

  const toggleCheck = (name: string) => {
    setChecked({ ...checked, [name]: !checked[name] });
  };

  return (
    <main className="min-h-screen bg-orange-50 text-gray-800 print:min-h-0 print:bg-white print:text-black">
      {/* 印刷するときはA4・ヘッダーなし */}
      <style>{`
        @media print {
          @page { size: A4; margin: 12mm; }
          body { background: white !important; }
          header, nav, footer { display: none !important; }
        }
      `}</style>

      <section className="mx-auto max-w-3xl px-4 py-10 sm:px-6 print:max-w-none print:p-0">

        {/* タイトル */}
        <div className="flex flex-wrap items-end justify-between gap-2 border-b-4 border-red-600 pb-2">
          <h1 className="text-3xl font-bold text-red-700">麻辣湯 注文メモ</h1>
          <p className="text-sm text-gray-500">このページをブックマークすると、いつでも見返せます</p>
        </div>

        {/* ① 具材を取る */}
        <div className="mt-6 rounded-2xl bg-white p-5 shadow print:rounded-none print:p-0 print:shadow-none">
          <h2 className="rounded-lg bg-red-600 px-3 py-1.5 text-lg font-bold text-white">
            ① 具材を取る
          </h2>
          <p className="mt-2 text-sm text-gray-500 print:hidden">
            取った具材をタップするとチェックが付きます。
          </p>

          {selectedIngredients.length === 0 ? (
            <p className="mt-3">具材は選ばれていません。</p>
          ) : (
            <div className="mt-3 grid gap-x-6 gap-y-4 sm:grid-cols-2">
              {INGREDIENT_GROUPS.map((group) => {
                const items = selectedIngredients.filter((item) => item.group === group);
                if (items.length === 0) return null;

                return (
                  <div key={group} className="break-inside-avoid">
                    <p className="border-b border-gray-300 font-bold">【{group}】</p>
                    <ul className="mt-1">
                      {items.map((item) => (
                        <li key={item.name}>
                          <button
                            onClick={() => toggleCheck(item.name)}
                            className={`flex w-full items-center gap-3 py-1.5 text-left text-lg ${
                              checked[item.name] ? "text-gray-400 line-through" : ""
                            }`}
                          >
                            <span className="text-xl leading-none">
                              {checked[item.name] ? "☑" : "☐"}
                            </span>
                            <span className="flex-1">{item.name}</span>
                            <span className="font-bold">
                              {amountLabelOf(item, order.ingredientAmounts[item.name])}
                            </span>
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          )}

          <p className="mt-4 rounded-lg bg-orange-50 px-3 py-2 print:bg-white print:px-0">
            具材の合計（はかりの目安）：<strong className="text-xl">約{totalGrams}g</strong>
          </p>
        </div>

        {/* ② レジで伝えること */}
        <div className="mt-6 break-inside-avoid rounded-2xl bg-white p-5 shadow print:rounded-none print:p-0 print:shadow-none">
          <h2 className="rounded-lg bg-red-600 px-3 py-1.5 text-lg font-bold text-white">
            ② レジで伝えること
          </h2>

          <table className="mt-3 w-full border-collapse">
            <tbody>
              {[
                ["スープ", order.soup],
                ["辛さ", `${order.spiciness}辛`],
                ["麺", order.noodle],
              ].map(([label, value]) => (
                <tr key={label}>
                  <th className="w-28 border border-gray-300 bg-gray-50 px-3 py-2 text-left font-normal">
                    {label}
                  </th>
                  <td className="border border-gray-300 px-3 py-2 text-2xl font-bold">{value}</td>
                </tr>
              ))}
              <tr>
                <th className="border border-gray-300 bg-gray-50 px-3 py-2 text-left font-normal">
                  追加トッピング
                </th>
                <td className="border border-gray-300 px-3 py-2 text-lg font-bold">
                  {selectedToppings.length > 0
                    ? selectedToppings
                        .map((name) => `${name} ×${order.toppingCounts[name]}`)
                        .join("、")
                    : "なし"}
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* ③ 金額の目安 */}
        <div className="mt-6 break-inside-avoid rounded-2xl bg-white p-5 shadow print:rounded-none print:p-0 print:shadow-none">
          <h2 className="rounded-lg bg-red-600 px-3 py-1.5 text-lg font-bold text-white">
            ③ 金額の目安
          </h2>

          <div className="mt-3 flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-0.5 text-sm text-gray-600">
              <p>基本料金：{BASE_PRICE}円</p>
              <p>スープ：＋{soupPrice}円 ／ 辛さ：＋{spicinessPrice}円 ／ 麺：＋{noodlePrice}円</p>
              <p>具材：＋{ingredientPrice}円（{totalGrams}g × {PRICE_PER_GRAM}円）</p>
              <p>追加トッピング：＋{toppingPrice}円（{toppingTotalCount}つ × {TOPPING_PRICE}円）</p>
            </div>

            <div className="rounded-xl border-2 border-red-600 px-5 py-2 text-right">
              <p className="text-sm">合計（目安）</p>
              <p className="text-3xl font-bold text-red-700">{totalPrice}円</p>
            </div>
          </div>

          <p className="mt-3 text-xs text-gray-500">
            ※具材の重さは目安です。お店で量った重さによって金額が変わります。
          </p>
        </div>

        {/* ボタン（印刷には出さない） */}
        <div className="mt-6 flex flex-wrap gap-3 print:hidden">
          <button
            onClick={() => window.print()}
            className="rounded-xl bg-red-600 px-6 py-3 font-bold text-white transition hover:bg-red-700"
          >
            印刷・PDFで保存
          </button>

          <a
            href="/products"
            className="rounded-xl border-2 border-red-600 px-6 py-3 font-bold text-red-600 transition hover:bg-red-50"
          >
            商品詳細で選び直す
          </a>
        </div>

      </section>
    </main>
  );
}
