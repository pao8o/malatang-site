export default function RecommendPage() { 
  return ( 
    <main className="min-h-screen bg-orange-50 text-gray-800"> 
      <section className="mx-auto max-w-5xl px-6 py-20"> 
 
        <h1 className="text-4xl font-bold text-red-700"> 
          おすすめ 
        </h1> 
 
        <p className="mt-4 text-lg"> 
          私のお気に入りを紹介します！ ！
        </p> 
 
        {/* ランキング */} 
        <div className="mt-10 grid gap-6 md:grid-cols-3"> 
 
          <div className="rounded-2xl bg-white p-6 shadow"> 
            <h2 className="text-2xl font-bold"> 
              具材 
            </h2> 
 
            <ol className="mt-5 space-y-3"> 
              <li>🥇 白きくらげ</li> 
              <li>🥈 山くらげ</li> 
              <li>🥉 えのき</li> 
            </ol> 
          </div> 
 
          <div className="rounded-2xl bg-white p-6 shadow"> 
            <h2 className="text-2xl font-bold"> 
              スープ 
            </h2> 
 
            <ol className="mt-5 space-y-3"> 
              <li>🥇 トムヤムクン</li> 
              <li>🥈 麻辣湯</li> 
              <li>🥉 酸辣湯</li> 
            </ol> 
          </div> 
 
          <div className="rounded-2xl bg-white p-6 shadow"> 
            <h2 className="text-2xl font-bold"> 
              麺 
            </h2> 
 
            <ol className="mt-5 space-y-3"> 
              <li>🥇 こんにゃく麺</li> 
              <li>🥈 太帯春雨</li> 
              <li>🥉 中太春雨</li> 
            </ol> 
          </div> 
 
        </div> 
 
        {/* 実際に食べた麻辣湯 */} 
        <div className="mt-10 rounded-2xl bg-white p-8 shadow"> 
 
          <h2 className="text-3xl font-bold"> 
            実際に食べた麻辣湯 
          </h2> 
 
          <p className="mt-4 leading-8"> 
            実際に食べた麻辣湯の写真をここで紹介します！
          </p> 
 
          <div className="mt-8 grid gap-8 md:grid-cols-2"> 
 
            {/* 1枚目 */} 
            <div className="overflow-hidden rounded-2xl bg-orange-50"> 
              <img 
                src="/images/malatang1.jpg" 
                alt="実際に食べた麻辣湯" 
                className="h-80 w-full object-cover" 
              /> 
 
              <div className="p-6"> 
                <h3 className="text-2xl font-bold"> 
                  2025/7/4
                </h3> 
 
                <p className="mt-3 leading-7"> 
                  トムヤムクン＋２辛＋太帯春雨
                </p> 
              </div> 
            </div> 
 
            {/* 2枚目 */} 
            <div className="overflow-hidden rounded-2xl bg-orange-50"> 
              <img 
                src="/images/malatang2.jpg" 
                alt="実際に食べた麻辣湯" 
                className="h-80 w-full object-cover" 
              /> 
 
              <div className="p-6"> 
                <h3 className="text-2xl font-bold"> 
                  2025/10/8
                </h3> 
 
                <p className="mt-3 leading-7"> 
                  トムヤムクン＋３辛＋中太春雨
                </p> 
              </div> 
            </div> 
 
            {/* 3枚目 */} 
            <div className="overflow-hidden rounded-2xl bg-orange-50"> 
              <img 
                src="/images/malatang3.jpg" 
                alt="実際に食べた麻辣湯" 
                className="h-80 w-full object-cover" 
              /> 
 
              <div className="p-6"> 
                <h3 className="text-2xl font-bold"> 
                  2025/11/17
                </h3> 
 
                <p className="mt-3 leading-7"> 
                  麻辣湯＋２辛＋中太春雨 
                </p> 
              </div> 
            </div> 
 
          </div> 
        </div> 
 
      </section> 
    </main> 
  ); 
}