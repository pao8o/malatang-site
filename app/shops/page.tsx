const shops = [
  {
    name: "七宝麻辣湯 渋谷店",
    area: "東京都",
    access: "渋谷駅から徒歩5分",
    url: "https://maratan.com/shibuya-2",
  },
  {
    name: "七宝麻辣湯 赤坂店",
    area: "東京都",
    access: "赤坂駅から徒歩5分",
    url: "https://maratan.com/akasaka-2",
  },
  {
    name: "七宝麻辣湯 吉祥寺北口店",
    area: "東京都",
    access: "吉祥寺駅から徒歩5分",
    url: "https://maratan.com/kichijoji",
  },
  {
    name: "七宝麻辣湯 三鷹店",
    area: "東京都",
    access: "三鷹駅南口から徒歩3分",
    url: "https://maratan.com/mitaka",
  },
  {
    name: "七宝麻辣湯 新宿南店",
    area: "東京都",
    access: "新宿駅南口から徒歩5分",
    url: "https://maratan.com/%E4%B8%83%E5%AE%9D%E9%BA%BB%E8%BE%A3%E6%B9%AF%E3%80%80%E6%96%B0%E5%AE%BF%E5%8D%97%E5%BA%97",
  },
  {
    name: "七宝麻辣湯 西荻窪店",
    area: "東京都",
    access: "西荻窪駅から徒歩1分",
    url: "https://maratan.com/%E4%B8%83%E5%AE%9D%E9%BA%BB%E8%BE%A3%E6%B9%AF%E3%80%80%E8%A5%BF%E8%8D%BB%E7%AA%AA%E5%BA%97",
  },
  {
    name: "七宝麻辣湯 横浜ポルタ店",
    area: "神奈川県",
    access: "横浜駅東口直結",
    url: "https://maratan.com/%E4%B8%83%E5%AE%9D%E9%BA%BB%E8%BE%A3%E6%B9%AF%E3%80%80%E6%A8%AA%E6%B5%9C%E3%83%9D%E3%83%AB%E3%82%BF%E5%BA%97",
  },
  {
    name: "七宝麻辣湯 関内店",
    area: "神奈川県",
    access: "関内駅から徒歩5分",
    url: "https://maratan.com/%E4%B8%83%E5%AE%9D%E9%BA%BB%E8%BE%A3%E6%B9%AF%E3%80%80%E9%96%A2%E5%86%85%E5%BA%97",
  },
  {
    name: "七宝麻辣湯 大船店",
    area: "神奈川県",
    access: "大船駅から徒歩5分",
    url: "https://maratan.com/%E4%B8%83%E5%AE%9D%E9%BA%BB%E8%BE%A3%E6%B9%AF%E3%80%80%E5%A4%A7%E8%88%B9%E5%BA%97",
  },
];

export default function ShopsPage() {
  return (
    <main
      style={{
        minHeight: "100vh",
        backgroundColor: "#fff8ef",
        padding: "60px 30px 80px",
        color: "#102a43",
      }}
    >
      <div
        style={{
          maxWidth: "1100px",
          margin: "0 auto",
        }}
      >
        {/* ページタイトル */}
        <h1
          style={{
            fontSize: "44px",
            fontWeight: "800",
            color: "#c91515",
            marginBottom: "10px",
            letterSpacing: "1px",
          }}
        >
          店舗一覧
        </h1>

        <p
          style={{
            fontSize: "20px",
            marginBottom: "45px",
            color: "#102a43",
          }}
        >
          私が実際に訪れた七宝麻辣湯の店舗を紹介します！！
        </p>

        {/* 店舗一覧 */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
            gap: "28px",
          }}
        >
          {shops.map((shop) => (
            <div
              key={shop.name}
              style={{
                backgroundColor: "#ffffff",
                borderRadius: "20px",
                padding: "26px",
                minHeight: "230px",
                boxShadow: "0 3px 10px rgba(0, 0, 0, 0.08)",
                border: "1px solid #f0e5d8",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              <div>
                {/* 地域 */}
                <span
                  style={{
                    display: "inline-block",
                    backgroundColor: "#fff0e8",
                    color: "#c91515",
                    padding: "6px 12px",
                    borderRadius: "20px",
                    fontSize: "14px",
                    fontWeight: "700",
                    marginBottom: "15px",
                  }}
                >
                  {shop.area}
                </span>

                {/* 店名 */}
                <h2
                  style={{
                    fontSize: "22px",
                    lineHeight: "1.5",
                    margin: "0 0 18px",
                    color: "#102a43",
                  }}
                >
                  {shop.name}
                </h2>

                {/* アクセス */}
                <p
                  style={{
                    fontSize: "16px",
                    lineHeight: "1.7",
                    margin: 0,
                    color: "#243b53",
                  }}
                >
                  📍 {shop.access}
                </p>
              </div>

              {/* 公式サイトボタン */}
              <a
                href={shop.url}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "block",
                  textAlign: "center",
                  marginTop: "22px",
                  padding: "11px 15px",
                  borderRadius: "12px",
                  backgroundColor: "#c91515",
                  color: "#ffffff",
                  textDecoration: "none",
                  fontWeight: "700",
                  fontSize: "15px",
                }}
              >
                公式サイトを見る
              </a>
            </div>
          ))}
        </div>
      </div>

      {/* 画面サイズに合わせて列数を変更 */}
      <style>{`
        @media (max-width: 900px) {
          main > div > div {
            grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
          }
        }

        @media (max-width: 600px) {
          main {
            padding: 40px 20px 60px !important;
          }

          h1 {
            font-size: 36px !important;
          }

          main > div > div {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </main>
  );
}