"use client";

import { useState } from "react";

// 上に並べるタブ
const TABS = ["スープ", "麺", "具材", "追加トッピング"] as const;
type Tab = (typeof TABS)[number];

// 具材の小見出し（この順番で表示する）
const TOPPING_GROUPS = ["練り物", "きのこ", "野菜", "その他具材"];

// 項目の形（group は具材だけ：小見出しの名前）
type MalatangItem = {
  name: string;
  category: Tab;
  group?: string;
  description: string;
};

export default function Home() {
  // 検索欄に入力された文字
  const [searchWord, setSearchWord] = useState("");

  // 選んでいるタブ
  const [selectedTab, setSelectedTab] = useState<Tab>("スープ");

  // 検索できる麻辣湯情報
  const malatangItems: MalatangItem[] = [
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
      name: "トムヤム",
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
      description: "ぷちぷちとした食感が特徴の、低カロリー麺です。",
    },
    {
      name: "魚卵団子",
      category: "具材",
      group: "練り物",
      description: "魚のすり身で作られていて中はプチプチ食感が特徴の、老若男女に大人気の食材です。",
    },
    {
      name: "翡翠餃子",
      category: "具材",
      group: "練り物",
      description: "緑の皮が特徴で、タネは魚介ベースの知る人ぞ知る食材です。",
    },
    {
      name: "肉入りワンタン",
      category: "具材",
      group: "練り物",
      description: "肉の旨みを楽しめる、つるっとした食感のワンタンです。",
    },
    {
      name: "水餃子",
      category: "具材",
      group: "練り物",
      description: "もちもちとした皮と中のお肉を楽しめる餃子です。",
    },
    {
      name: "もち米焼売",
      category: "具材",
      group: "練り物",
      description: "もちもちのもち米が包まれた、食べ応えのある焼売です。",
    },
    {
      name: "小籠包",
      category: "具材",
      group: "練り物",
      description: "肉の味わいを楽しめる具材です。",
    },
    {
      name: "軟骨入り団子",
      category: "具材",
      group: "練り物",
      description: "コリコリとした軟骨の食感が特徴の、肉肉しいお団子です。",
    },
    {
      name: "チーズトッポギ",
      category: "具材",
      group: "練り物",
      description: "お餅のトッポギの中にチーズが入っている腹持ちの良い食材です。",
    },
    {
      name: "えび団子",
      category: "具材",
      group: "練り物",
      description: "えびのすり身で作られた、えびの風味がよく感じられるお団子です。",
    },
    {
      name: "ソーセージ",
      category: "具材",
      group: "練り物",
      description: "肉の旨みがあり、食べ応えのある具材です。",
    },
    {
      name: "がんもどき",
      category: "具材",
      group: "練り物",
      description: "豆腐を使った具材で、スープの味が染み込みやすい食材です。",
    },
    {
      name: "高野豆腐",
      category: "具材",
      group: "練り物",
      description: "スープをよく吸い込み、独特の食感が楽しめる具材です。",
    },
    {
      name: "鴨団子",
      category: "具材",
      group: "練り物",
      description: "鴨肉の旨みがぎゅっと詰まった、ジューシーなお団子です。",
    },
    {
      name: "白きくらげ",
      category: "具材",
      group: "きのこ",
      description: "食物繊維がたっぷりな、スープとよく合うきくらげです。",
    },
    {
      name: "黒きくらげ",
      category: "具材",
      group: "きのこ",
      description: "コリコリとした食感が特徴です。",
    },
    {
      name: "白えのき",
      category: "具材",
      group: "きのこ",
      description: "食感がよく、比較的食べやすいきのこです。",
    },
    {
      name: "舞茸",
      category: "具材",
      group: "きのこ",
      description: "香りがよく、独特の風味が楽しめるきのこです。",
    },
    {
      name: "しめじ",
      category: "具材",
      group: "きのこ",
      description: "食べごたえがあり、スープによく合うきのこです。",
    },
    {
      name: "ふくろだけ",
      category: "具材",
      group: "きのこ",
      description: "コリコリとした食感が特徴で、少量から挑戦しやすい具材です。",
    },
    {
      name: "オレンジ白菜",
      category: "具材",
      group: "野菜",
      description: "白菜より甘みが強く、鮮やかなオレンジ色が特徴の野菜です。",
    },
    {
      name: "ちぢみほうれん草",
      category: "具材",
      group: "野菜",
      description: "寒さで甘みが増した、肉厚で味の濃いほうれん草です。",
    },
    {
      name: "玉ねぎ",
      category: "具材",
      group: "野菜",
      description: "スープとよく絡む野菜です。",
    },
    {
      name: "長ネギ",
      category: "具材",
      group: "野菜",
      description: "香りと甘みがあり、スープによく合う野菜です。",
    },
    {
      name: "レンコン",
      category: "具材",
      group: "野菜",
      description: "シャキシャキとした食感が特徴です。",
    },
    {
      name: "アスパラガス",
      category: "具材",
      group: "野菜",
      description: "食感が良く、風味もあり、食べ応えのある野菜です。",
    },
    {
      name: "にんにくの芽",
      category: "具材",
      group: "野菜",
      description: "独特な風味が特徴です。",
    },
    {
      name: "ニラ",
      category: "具材",
      group: "野菜",
      description: "香りが強く、麻辣湯の風味を引き立てます。",
    },
    {
      name: "豆苗",
      category: "具材",
      group: "野菜",
      description: "スープとの相性がよく、手軽に食べられる野菜です。",
    },
    {
      name: "小松菜",
      category: "具材",
      group: "野菜",
      description: "スープとの相性抜群な野菜です。",
    },
    {
      name: "チンゲン菜",
      category: "具材",
      group: "野菜",
      description: "シャキシャキとした食感が楽しめる野菜です。",
    },
    {
      name: "もやし",
      category: "具材",
      group: "野菜",
      description: "スープとよく合う定番野菜です。",
    },
    {
      name: "白菜",
      category: "具材",
      group: "野菜",
      description: "スープとの相性がよく、やわらかな食感が特徴の具材です。",
    },
    {
      name: "ミニトマト",
      category: "具材",
      group: "野菜",
      description: "酸味と甘みがあり、麻辣湯に彩りを加える具材です。",
    },
    {
      name: "ヤングコーン",
      category: "具材",
      group: "野菜",
      description: "シャキシャキとした食感と自然な甘みが特徴です。",
    },
    {
      name: "やまくらげ",
      category: "具材",
      group: "野菜",
      description: "レタスの茎を乾燥させて物で、コリコリとした食感が特徴の食物繊維が豊富な具材です。",
    },
    {
      name: "カリフラワー",
      category: "具材",
      group: "野菜",
      description: "スープがよく絡む野菜です。",
    },
    {
      name: "パプリカ",
      category: "具材",
      group: "野菜",
      description: "彩りがよく、シャキシャキとした食感が楽しめる野菜です。",
    },
    {
      name: "さつまいも",
      category: "具材",
      group: "野菜",
      description: "自然な甘みがあり、辛いスープの口直しになります。",
    },
    {
      name: "うずら",
      category: "具材",
      group: "その他具材",
      description: "小さく食べやすく、スープとの相性がよいです。",
    },
    {
      name: "かにかま",
      category: "具材",
      group: "その他具材",
      description: "スープと味がよく絡む、お子様でも食べやすい具材です。",
    },
    {
      name: "厚焼き玉子",
      category: "具材",
      group: "その他具材",
      description: "甘めの卵焼きで、塩辛い麻辣湯の丁度いい口直しになります。",
    },
    {
      name: "ブンモジャ",
      category: "具材",
      group: "その他具材",
      description: "もちもちとした食感が特徴で、若者に大人気の食材です。",
    },
    {
      name: "湯葉",
      category: "具材",
      group: "その他具材",
      description: "やわらかな食感で、スープの味がよく染み込む具材です。",
    },
    {
      name: "豚肉",
      category: "追加トッピング",
      description: "肉系の具材で一番人気の食材です。",
    },
    {
      name: "牛肉",
      category: "追加トッピング",
      description: "しっかりとした肉の旨みが楽しめる具材です。",
    },
    {
      name: "羊肉",
      category: "追加トッピング",
      description: "独特の風味と肉の旨みが楽しめる具材です。",
    },
    {
      name: "鶏肉",
      category: "追加トッピング",
      description: "あっさりとした味わいで、スープと相性のよい肉系の具材です。",
    },
    {
      name: "えび",
      category: "追加トッピング",
      description: "ぷりぷりとした食感と魚介の旨みが特徴の具材です。",
    },
    {
      name: "いか",
      category: "追加トッピング",
      description: "歯ごたえがあり、魚介の旨みを楽しめる具材です。",
    },
    {
      name: "ほたて",
      category: "追加トッピング",
      description: "魚介の旨みを楽しめる具材です。",
    },
    {
      name: "あさり",
      category: "追加トッピング",
      description: "貝の旨みがスープに広がる魚介系の具材です。",
    },
    {
      name: "モッツァレラチーズ",
      category: "追加トッピング",
      description: "まろやかな味わいで、若者に大人気のトッピングです。",
    },
    {
      name: "半熟味玉",
      category: "追加トッピング",
      description: "当店ならではの味付けが楽しめる大人気トッピングです。",
    },
    {
      name: "生卵",
      category: "追加トッピング",
      description: "スープに入れることでまろやかな味わいになります。",
    },
    {
      name: "フータマ",
      category: "追加トッピング",
      description: "もちもちとした食感の具材です。",
    },
    {
      name: "パクチー",
      category: "追加トッピング",
      description: "独特の香りが特徴で、麻辣湯の風味を引き立てます。",
    },
    {
      name: "豆腐",
      category: "追加トッピング",
      description: "やわらかな食感で、優しい麻辣湯を作り出す具材です。",
    },
    {
      name: "納豆",
      category: "追加トッピング",
      description: "独特の風味と粘りで個性的な味わいを楽しめる具材です。",
    },
    {
      name: "めかぶ",
      category: "追加トッピング",
      description: "独特の粘りと食感が楽しめる海藻系の具材です。",
    },
    {
      name: "高菜",
      category: "追加トッピング",
      description: "ほどよい塩味と風味がスープのアクセントになります。",
    },
    {
      name: "肉味噌",
      category: "追加トッピング",
      description: "肉の旨みと生姜の味が引き立つ具材です。",
    },
  ];

  // 入力された文字に合うものだけ残す（「きのこ」など小見出しの名前でも探せる）
  const searchedItems = malatangItems.filter((item) => {
    return (
      item.name.includes(searchWord) ||
      item.category.includes(searchWord) ||
      item.description.includes(searchWord) ||
      (item.group ?? "").includes(searchWord)
    );
  });

  // 選んでいるタブのものだけ残す
  const filteredItems = searchedItems.filter((item) => item.category === selectedTab);

  // 表示するまとまり（具材タブのときだけ小見出しごとに分ける）
  const sections =
    selectedTab === "具材"
      ? TOPPING_GROUPS.map((group) => ({
          title: group,
          items: filteredItems.filter((item) => item.group === group),
        })).filter((section) => section.items.length > 0)
      : [{ title: "", items: filteredItems }];

  // タブに出す件数
  const countOf = (tab: Tab) => searchedItems.filter((item) => item.category === tab).length;

  return (
    <main className="min-h-screen bg-orange-50 text-gray-800">
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6">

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
            気になるスープ・麺・具材・トッピングを検索できます。
          </p>

          <input
            type="text"
            value={searchWord}
            onChange={(e) => setSearchWord(e.target.value)}
            placeholder="例：麻辣湯、太帯春雨、黒きくらげ"
            className="mt-6 w-full rounded-xl border border-gray-300 px-5 py-4 text-lg outline-none focus:border-red-500"
          />

          {/* タブ（横並びのラベル） */}
          <div className="mt-6 flex flex-wrap gap-2">
            {TABS.map((tab) => (
              <button
                key={tab}
                onClick={() => setSelectedTab(tab)}
                className={`rounded-full border px-5 py-1.5 text-sm font-bold transition ${
                  selectedTab === tab
                    ? "border-red-600 bg-red-600 text-white"
                    : "border-gray-300 bg-white text-gray-600 hover:border-red-400 hover:text-red-600"
                }`}
              >
                {tab}
                <span className="ml-1.5 font-normal opacity-80">{countOf(tab)}</span>
              </button>
            ))}
          </div>

          <p className="mt-4 text-gray-600">
            {searchWord
              ? `「${searchWord}」の検索結果（${selectedTab}）`
              : `${selectedTab}を表示しています`}
          </p>

          {sections.map((section) => (
            <div key={section.title || selectedTab} className="mt-6">
              {/* 小見出し（具材タブのときだけ） */}
              {section.title && (
                <h3 className="border-l-4 border-red-600 pl-3 text-lg font-bold">
                  {section.title}
                </h3>
              )}

              <div className="mt-4 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3 xl:grid-cols-4">
                {section.items.map((item) => (
                  <div
                    key={item.name}
                    className="rounded-xl bg-orange-50 p-4 sm:p-5"
                  >
                    <h3 className="text-base font-bold sm:text-xl">
                      {item.name}
                    </h3>

                    <p className="mt-2 text-sm sm:text-base">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}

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
