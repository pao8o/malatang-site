"use client";

import Link from "next/link";

export default function Navbar() {
  return (
    <nav
      style={{
        backgroundColor: "#ffffff",
        borderBottom: "1px solid #f0e5d8",
        position: "sticky",
        top: 0,
        zIndex: 1000,
      }}
    >
      <div
        style={{
          maxWidth: "1100px",
          margin: "0 auto",
          padding: "16px 30px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "30px",
        }}
      >
        <Link
          href="/"
          style={{
            textDecoration: "none",
            color: "#c91515",
            fontSize: "24px",
            fontWeight: "800",
            whiteSpace: "nowrap",
          }}
        >
          🍜 麻辣湯サイト
        </Link>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "24px",
          }}
        >
          <Link href="/" className="nav-link">
            Home
          </Link>

          <Link href="/products" className="nav-link">
            商品詳細
          </Link>

          <Link href="/shops" className="nav-link">
            店舗一覧
          </Link>

          <Link href="/recommend" className="nav-link">
            おすすめ
          </Link>

          <Link href="/reviews" className="nav-link">
  店舗評価・レビュー
</Link>

        </div>
      </div>

      <style>{`
        .nav-link {
          text-decoration: none;
          color: #102a43;
          font-size: 16px;
          font-weight: 700;
          transition: color 0.2s ease;
          white-space: nowrap;
        }

        .nav-link:hover {
          color: #c91515;
        }

        @media (max-width: 700px) {
          nav > div {
            flex-direction: column;
            gap: 12px !important;
            padding: 14px 20px !important;
          }

          nav > div > div {
            gap: 16px !important;
            flex-wrap: wrap;
            justify-content: center;
          }
        }
      `}</style>
    </nav>
  );
}