"use client";

import { useState } from "react";

export default function Home() {
  // 検索欄に入力された文字
  const [searchWord, setSearchWord] = useState("");

  const [showAll, setShowAll] = useState(false);

  // 検索できる麻辣湯情報
  const malatangItems = [
    {
      name: "麻辣湯",
      category: "スープ",
      description: "麻辣湯の基本となるベースのスープです。",
    },
    {
      name: "胡麻坦々",
      category: "スープ",
      description: "まろやかな味わいのスープです。",
    },
    {
      name: "トムヤムクン",
      category: "スープ",
      description: "酸味のあるパンチの効いたスープです。",
    },
    {
      name: "酸辣湯",
      category: "スープ",
      description: "酸味のある黒酢の味が効いたスープです。",
    },
    {
      name: "豆乳",
      category: "スープ",
      description: "身体に優しい冬季限定のスープです。",
    },
    {
      name: "極薬膳",
      category: "スープ",
      description: "薬膳感をふんだんに味わえるスープです。",
    },
    {
      name: "強壮油",
      category: "スープ",
      description: "時間をかけて抽出した特製の薬膳油を加えたスープです。",
    },
    {
      name: "中太春雨",
      category: "麺",
      description: "基本料金に含まれるベースの春雨です。",
    },
    {
      name: "太帯春雨",
      category: "麺",
      description: "基本料金に含まれる幅の広いタイプの春雨です。",
    },
    {
      name: "中華麺",
      category: "麺",
      description: "一般的な中華麺です。",
    },
    {
      name: "こんにゃく麵",
      category: "麺",
      description: "カロリーが低く、ヘルシーな麺です。",
    },
    {
      name: "海藻麵",
      category: "麺",
      description: "ぷちぷちとした食感が特徴の麺です。",
    },
        {
      name: "白菜",
      category: "具材",
      description: "スープとの相性がよく、やわらかな食感が特徴の具材です。",
    },
    {
      name: "青梗菜",
      category: "具材",
      description: "シャキシャキとした食感が楽しめる野菜です。",
    },
    {
      name: "小松菜",
      category: "具材",
      description: "スープとの相性抜群な野菜です。",
    },
    {
      name: "春菊",
      category: "具材",
      description: "独特の香りと風味が楽しめる野菜です。",
    },
    {
      name: "もやし",
      category: "具材",
      description: "シャキシャキとした食感が特徴の定番野菜です。",
    },
    {
      name: "豆苗",
      category: "具材",
      description: "スープとの相性がよく、手軽に食べられる野菜です。",
    },
    {
      name: "えのき",
      category: "具材",
      description: "細長く、面白い食感が特徴のきのこです。",
    },
    {
      name: "舞茸",
      category: "具材",
      description: "香りがよく、独特の食感が楽しめるきのこです。",
    },
    {
      name: "しめじ",
      category: "具材",
      description: "歯ごたえがあり、スープによく合うきのこです。",
    },
    {
      name: "はなびらたけ",
      category: "具材",
      description: "コリコリとした食感で癖があまりない秋限定食材です。",
    },
    {
      name: "霜降りひらたけ",
      category: "具材",
      description: "スープの味がよく染み込む、秋限定食材です。",
    },
    {
      name: "黒きくらげ",
      category: "具材",
      description: "コリコリとした食感が特徴のきくらげです。",
    },
    {
      name: "白きくらげ",
      category: "具材",
      description: "コリコリとした食感が特徴で、スープとよく合います。",
    },
    {
      name: "ブンモジャ",
      category: "具材",
      description: "もちもちとした食感が特徴で、若者に大人気の食材です。",
    },
    {
      name: "玉ねぎ",
      category: "具材",
      description: "甘みがあり、スープとの相性がよい野菜です。",
    },
    {
      name: "にら",
      category: "具材",
      description: "香りが強く、麻辣湯の風味を引き立てる野菜です。",
    },
    {
      name: "長ネギ",
      category: "具材",
      description: "香りと甘みがあり、スープによく合う野菜です。",
    },
    {
      name: "アスパラガス",
      category: "具材",
      description: "シャキシャキとした食感が特徴の野菜です。",
    },
    {
      name: "湯葉",
      category: "具材",
      description: "やわらかな食感で、スープの味がよく染み込む具材です。",
    },
    {
      name: "ヤングコーン",
      category: "具材",
      description: "シャキシャキとした食感と自然な甘みが特徴です。",
    },
    {
      name: "ふくろたけ",
      category: "具材",
      description: "コリコリとした食感が特徴で、少量から選べて挑戦しやすい具材です。",
    },
    {
      name: "うずらの卵",
      category: "具材",
      description: "小さく食べやすく、スープとの相性がよい具材です。",
    },
    {
      name: "パプリカ",
      category: "具材",
      description: "彩りがよく、シャキシャキとした食感が楽しめる野菜です。",
    },
    {
      name: "山くらげ",
      category: "具材",
      description: "コリコリとした食感が特徴で、食物繊維が豊富な具材です。",
    },
    {
      name: "にんにくの芽",
      category: "具材",
      description: "独特な風味が特徴です。",
    },
    {
      name: "さつまいも",
      category: "具材",
      description: "自然な甘みがあり、辛いスープのアクセントになります。",
    },
    {
      name: "高野豆腐",
      category: "具材",
      description: "スープをよく吸い込み、独特の食感が楽しめる具材です。",
    },
    {
      name: "れんこん",
      category: "具材",
      description: "シャキシャキとした食感が特徴の野菜です。",
    },
    {
      name: "揚げパン",
      category: "具材",
      description: "スープを吸わせて楽しめる、食べ応えのある具材です。",
    },
    {
      name: "かにかま",
      category: "具材",
      description: "スープと味がよく絡む、お子様でも食べやすい具材です。",
    },
    {
      name: "厚焼き玉子",
      category: "具材",
      description: "甘めの卵焼きで、塩辛い麻辣湯の丁度いい口直しになります。",
    },
    {
      name: "ミニトマト",
      category: "具材",
      description: "酸味と甘みがあり、スープに彩りを加える具材です。",
    },
    {
      name: "ソーセージ",
      category: "具材",
      description: "肉の旨みがあり、食べ応えのある具材です。",
    },
    {
      name: "チーズトッポギ",
      category: "具材",
      description: "お餅のトッポギの中にチーズが入っている腹持ちの良い食材です。",
    },
    {
      name: "えび団子",
      category: "具材",
      description: "えびのすり身で作られた、えびの風味がよく感じられるお団子です。",
    },
    {
      name: "軟骨入り団子",
      category: "具材",
      description: "コリコリとした軟骨の食感が特徴の、肉肉しいお団子です。",
    },
    {
      name: "がんもどき",
      category: "具材",
      description: "豆腐を使った具材で、スープの味が染み込みやすい食材です。",
    },
    {
      name: "生姜入りとり団子",
      category: "具材",
      description: "生姜の味が効いた身体温まるお団子です。",
    },
    {
      name: "魚卵団子",
      category: "具材",
      description: "魚のすり身で作られていて中はプチプチ食感が特徴の、老若男女に大人気の食材です。",
    },
    {
      name: "肉入りワンタン",
      category: "具材",
      description: "肉の旨みを楽しめる、つるっとした食感のワンタンです。",
    },
    {
      name: "小籠包",
      category: "具材",
      description: "肉の旨みとジューシーな味わいを楽しめる具材です。",
    },
    {
      name: "水餃子",
      category: "具材",
      description: "もちもちとした皮と具材を楽しめる餃子です。",
    },
    {
      name: "翡翠餃子",
      category: "具材",
      description: "緑の皮が特徴で、タネは魚介ベースの知る人ぞ知る食材です。",
    },
    {
      name: "豚肉",
      category: "具材",
      description: "肉系の具材で一番人気の食材です。",
    },
    {
      name: "牛肉",
      category: "具材",
      description: "しっかりとした肉の旨みが楽しめる具材です。",
    },
    {
      name: "ラム肉",
      category: "具材",
      description: "独特の風味と肉の旨みが楽しめる具材です。",
    },
    {
      name: "とり肉",
      category: "具材",
      description: "あっさりとした味わいで、スープと相性のよい肉系の具材です。",
    },
    {
      name: "いか",
      category: "具材",
      description: "歯ごたえがあり、魚介の旨みを楽しめる具材です。",
    },
    {
      name: "えび",
      category: "具材",
      description: "ぷりぷりとした食感と魚介の旨みが特徴の具材です。",
    },
    {
      name: "ほたて",
      category: "具材",
      description: "魚介の旨みを楽しめる具材です。",
    },
    {
      name: "あさり",
      category: "具材",
      description: "貝の旨みがスープに広がる魚介系の具材です。",
    },
    {
      name: "半熟味玉",
      category: "具材",
      description: "当店ならではの味付けが楽しめる大人気トッピングです。",
    },
    {
      name: "生卵",
      category: "具材",
      description: "スープに入れることでまろやかな味わいになります。",
    },
    {
      name: "ふーたま",
      category: "具材",
      description: "麩と卵を組み合わせた、もちもちとした食感の具材です。",
    },
    {
      name: "肉味噌",
      category: "具材",
      description: "肉の旨みと生姜の味が引き立つ具材です。",
    },
    {
      name: "パクチー",
      category: "具材",
      description: "独特の香りが特徴で、麻辣湯の風味を引き立てます。",
    },
    {
      name: "モッツァレラチーズ",
      category: "具材",
      description: "まろやかな味わいで、若者に大人気のトッピングです。",
    },
    {
      name: "高菜",
      category: "具材",
      description: "ほどよい塩味と風味があり、スープのアクセントになります。",
    },
    {
      name: "めかぶ",
      category: "具材",
      description: "独特の粘りと食感が楽しめる海藻系の具材です。",
    },
    {
      name: "納豆",
      category: "具材",
      description: "独特の風味と粘りがあり、個性的な味わいを楽しめる具材です。",
    },
    {
      name: "豆腐",
      category: "具材",
      description: "やわらかな食感で、優しい麻辣湯を作り出す具材です。",
    },
  ];

  // 入力された文字に合うものだけ表示
  const filteredItems = malatangItems.filter((item) => {
    return (
      item.name.includes(searchWord) ||
      item.category.includes(searchWord) ||
      item.description.includes(searchWord)
    );
  });

  const displayedItems = searchWord || showAll
  ? filteredItems
  : filteredItems.slice(0, 6);

  return (
    <main className="min-h-screen bg-orange-50 text-gray-800">
      <section className="mx-auto max-w-5xl px-6 py-20">

        {/* タイトル */}
        <h1 className="text-5xl font-bold text-red-700">
          麻辣湯サイト
        </h1>

        <p className="mt-6 text-xl">
          自分好みの麻辣湯を見つけよう！！
        </p>

        {/* 麻辣湯とは */}
        <div className="mt-12 rounded-2xl bg-white p-8 shadow">
          <h2 className="text-3xl font-bold">
            麻辣湯とは？
          </h2>

          <p className="mt-4 leading-8">
            麻辣湯は、様々な具材や麺、スープなどを自分好みに組み合わせて楽しめます。 
            また、薬膳や香辛料による発汗・血行促進に加え、野菜やきのこ類などの食物繊維で腸活も期待できる、健康的な中国料理です。 

          </p>
        </div>

        {/* 検索 */}
        <div className="mt-8 rounded-2xl bg-white p-8 shadow">
          <h2 className="text-3xl font-bold">
            検索
          </h2>

          <p className="mt-3">
            気になる具材・スープ・麺を検索できます。
          </p>

          <input
            type="text"
            value={searchWord}
            onChange={(e) => setSearchWord(e.target.value)}
            placeholder="例：青梗菜、太帯春雨、麻辣湯"
            className="mt-6 w-full rounded-xl border border-gray-300 px-5 py-4 text-lg outline-none focus:border-red-500"
          />

          <p className="mt-4 text-gray-600">
            {searchWord
              ? `「${searchWord}」の検索結果`
              : "すべての項目を表示しています"}
          </p>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {displayedItems.map((item) => (
              <div
                key={item.name}
                className="rounded-xl bg-orange-50 p-5"
              >
                <p className="text-sm font-bold text-red-600">
                  {item.category}
                </p>

                <h3 className="mt-1 text-xl font-bold">
                  {item.name}
                </h3>

                <p className="mt-2">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          {!searchWord && filteredItems.length > 10 && (
  <div className="mt-8 text-center">
    <button
      onClick={() => setShowAll(!showAll)}
      className="rounded-xl bg-red-600 px-8 py-3 text-lg font-bold text-white transition hover:bg-red-700"
    >
      {showAll ? "▲ 閉じる" : "▼ もっと見る"}
    </button>
  </div>
)}

          {filteredItems.length === 0 && (
            <p className="mt-6 text-center text-gray-500">
              該当する項目がありません。
            </p>
          )}
        </div>

        {/* このサイトについて */}
        <div className="mt-8 rounded-2xl bg-white p-8 shadow">
          <h2 className="text-3xl font-bold">
            このサイトについて
          </h2>

          <p className="mt-4 leading-8">
            麻辣湯について知りたい人や、
            自分好みの麻辣湯を探している人に向けた
            麻辣湯紹介サイトです。麻辣湯の具材やスープ、店舗情報やおすすめの組み合わせなどについて紹介します！ 

          </p>
        </div>

      </section>
    </main>
  );
}
