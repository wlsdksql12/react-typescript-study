import { productListReviewSchema } from "./productReview.schema";

export async function fetchGetProductReview() {
  const response = await fetch("https://dummyjson.com/products?limit=20");

  if (!response.ok) {
    throw new Error("HTTP GET 요청 실패");
  }

  const result: unknown = await response.json();
  console.log(result);
  const parsed = productListReviewSchema.safeParse(result);

  if (!parsed.success) {
    throw new Error("데이터 타입 검증 실패");
  }

  return parsed.data;
}
