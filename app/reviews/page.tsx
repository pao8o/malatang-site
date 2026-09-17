"use client";

import { useState } from "react";
import { Provider } from "../../components/ui/provider";
import {
  Box,
  Heading,
  Text,
  Button,
  Badge,
  SimpleGrid,
  Card,
  Stack,
  Textarea,
} from "@chakra-ui/react";

type Review = {
  rating: number;
  comment: string;
};

const shops = [
  {
    name: "七宝麻辣湯 渋谷店",
    area: "東京都",
    access: "渋谷駅から徒歩5分",
  },
  {
    name: "七宝麻辣湯 赤坂店",
    area: "東京都",
    access: "赤坂駅から徒歩5分",
  },
  {
    name: "七宝麻辣湯 吉祥寺北口店",
    area: "東京都",
    access: "吉祥寺駅から徒歩5分",
  },
  {
    name: "七宝麻辣湯 三鷹店",
    area: "東京都",
    access: "三鷹駅南口から徒歩3分",
  },
  {
    name: "七宝麻辣湯 新宿南店",
    area: "東京都",
    access: "新宿駅南口から徒歩5分",
  },
  {
    name: "七宝麻辣湯 西荻窪店",
    area: "東京都",
    access: "西荻窪駅から徒歩1分",
  },
  {
    name: "七宝麻辣湯 横浜ポルタ店",
    area: "神奈川県",
    access: "横浜駅東口直結",
  },
  {
    name: "七宝麻辣湯 関内店",
    area: "神奈川県",
    access: "関内駅から徒歩5分",
  },
  {
    name: "七宝麻辣湯 大船店",
    area: "神奈川県",
    access: "大船駅から徒歩5分",
  },
];

export default function ReviewsPage() {
  const [reviews, setReviews] = useState<Record<string, Review[]>>(
    Object.fromEntries(
      shops.map((shop) => [shop.name, []])
    )
  );

  const [selectedShop, setSelectedShop] = useState(
    shops[0].name
  );

  const [rating, setRating] = useState("5");
  const [comment, setComment] = useState("");

  const [openShop, setOpenShop] = useState<string | null>(
    null
  );

  const addReview = () => {
    if (!comment.trim()) {
      return;
    }

    const newReview: Review = {
      rating: Number(rating),
      comment: comment.trim(),
    };

    setReviews((currentReviews) => ({
      ...currentReviews,
      [selectedShop]: [
        ...currentReviews[selectedShop],
        newReview,
      ],
    }));

    setComment("");
    setRating("5");
  };

  return (
    <Provider>
      <Box
        p={{ base: "6", md: "8" }}
        maxWidth="1200px"
        margin="0 auto"
      >
        <Heading mb="2">
          店舗評価・レビュー
        </Heading>

        <Text mb="8">
          七宝麻辣湯のお店の評価やレビューを確認できます！
        </Text>

        {/* 店舗一覧 */}
        <SimpleGrid
          columns={{ base: 1, md: 2, lg: 3 }}
          gap="6"
        >
          {shops.map((shop) => {
            const shopReviews = reviews[shop.name];

            const averageRating =
              shopReviews.length > 0
                ? (
                    shopReviews.reduce(
                      (sum, review) =>
                        sum + review.rating,
                      0
                    ) / shopReviews.length
                  ).toFixed(1)
                : "0";

            return (
              <Card.Root key={shop.name}>
                <Card.Body>
                  <Stack gap="4">
                    {/* 地域 */}
                    <Badge
                      colorPalette="red"
                      width="fit-content"
                    >
                      {shop.area}
                    </Badge>

                    {/* 店舗名 */}
                    <Heading size="md">
                      {shop.name}
                    </Heading>

                    {/* アクセス */}
                    <Text>
                      📍 {shop.access}
                    </Text>

                    {/* 評価 */}
                    <Badge
                      colorPalette="red"
                      width="fit-content"
                    >
                      ★ {averageRating} / 5
                    </Badge>

                    {/* レビュー件数 */}
                    <Text>
                      {shopReviews.length}件のレビュー
                    </Text>

                    {/* レビューを見る */}
                    <Button
                      colorPalette="red"
                      onClick={() =>
                        setOpenShop(
                          openShop === shop.name
                            ? null
                            : shop.name
                        )
                      }
                    >
                      {openShop === shop.name
                        ? "レビューを閉じる"
                        : "レビューを見る"}
                    </Button>

                    {/* この店舗のレビュー */}
                    {openShop === shop.name && (
                      <Box
                        mt="2"
                        p="4"
                        backgroundColor="#fff8ef"
                        borderRadius="12px"
                      >
                        <Heading
                          size="sm"
                          mb="3"
                        >
                          {shop.name} のレビュー
                        </Heading>

                        {shopReviews.length === 0 ? (
                          <Text>
                            まだレビューはありません。
                          </Text>
                        ) : (
                          <Stack gap="3">
                            {shopReviews.map(
                              (review, index) => (
                                <Card.Root
                                  key={index}
                                >
                                  <Card.Body>
                                    <Text>
                                      {"★".repeat(
                                        review.rating
                                      )}
                                      {"☆".repeat(
                                        5 -
                                          review.rating
                                      )}
                                    </Text>

                                    <Text mt="2">
                                      {review.comment}
                                    </Text>
                                  </Card.Body>
                                </Card.Root>
                              )
                            )}
                          </Stack>
                        )}
                      </Box>
                    )}
                  </Stack>
                </Card.Body>
              </Card.Root>
            );
          })}
        </SimpleGrid>

        {/* レビュー投稿 */}
        <Box mt="12">
          <Heading size="lg" mb="4">
            レビューを書く
          </Heading>

          <Card.Root>
            <Card.Body>
              <Stack gap="5">

                {/* 店舗選択 */}
                <Box>
                  <Text
                    mb="2"
                    fontWeight="bold"
                  >
                    店舗
                  </Text>

                  <select
                    value={selectedShop}
                    onChange={(e) =>
                      setSelectedShop(
                        e.target.value
                      )
                    }
                    style={{
                      width: "100%",
                      padding: "10px",
                      border:
                        "1px solid #CBD5E0",
                      borderRadius: "6px",
                      backgroundColor:
                        "white",
                      fontSize: "16px",
                    }}
                  >
                    {shops.map((shop) => (
                      <option
                        key={shop.name}
                        value={shop.name}
                      >
                        {shop.name}
                      </option>
                    ))}
                  </select>
                </Box>

                {/* 評価 */}
                <Box>
                  <Text
                    mb="2"
                    fontWeight="bold"
                  >
                    評価
                  </Text>

                  <select
                    value={rating}
                    onChange={(e) =>
                      setRating(
                        e.target.value
                      )
                    }
                    style={{
                      width: "100%",
                      padding: "10px",
                      border:
                        "1px solid #CBD5E0",
                      borderRadius: "6px",
                      backgroundColor:
                        "white",
                      fontSize: "16px",
                    }}
                  >
                    <option value="5">
                      ★★★★★ 5
                    </option>

                    <option value="4">
                      ★★★★☆ 4
                    </option>

                    <option value="3">
                      ★★★☆☆ 3
                    </option>

                    <option value="2">
                      ★★☆☆☆ 2
                    </option>

                    <option value="1">
                      ★☆☆☆☆ 1
                    </option>
                  </select>
                </Box>

                {/* コメント */}
                <Box>
                  <Text
                    mb="2"
                    fontWeight="bold"
                  >
                    コメント
                  </Text>

                  <Textarea
                    value={comment}
                    onChange={(e) =>
                      setComment(
                        e.target.value
                      )
                    }
                    placeholder="この店舗の感想を書いてください"
                    rows={5}
                  />
                </Box>

                {/* 投稿ボタン */}
                <Button
                  colorPalette="red"
                  onClick={addReview}
                >
                  レビューを投稿
                </Button>
              </Stack>
            </Card.Body>
          </Card.Root>
        </Box>
      </Box>
    </Provider>
  );
}