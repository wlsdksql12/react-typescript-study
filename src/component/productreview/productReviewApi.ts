import {
  productListReviewSchema,
  productReviewSchema,
  type productEditReviewData,
  type productListReviewData,
  type productReviewData,
} from "./productReview.schema";

export async function fetchGetProductReview(): Promise<productListReviewData> {
  const response = await fetch("https://dummyjson.com/products?limit=20");

  if (!response.ok) {
    throw new Error("HTTP GET 요청 실패");
  }

  const result: unknown = await response.json();

  const parsed = productListReviewSchema.safeParse(result);

  if (!parsed.success) {
    throw new Error("데이터 타입 검증 실패");
  }

  return parsed.data;
}

export async function fetchPostProductReview(data: productReviewData) {
  console.log(data);
  const response = await fetch("https://dummyjson.com/products/add", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error("HTTP POST 요청 실패");
  }

  const result: unknown = await response.json();

  const parsed = productReviewSchema.safeParse(result);

  if (!parsed.success) {
    throw new Error("데이터 타입 검증 실패");
  }

  return parsed.data;
}

export async function fetchPatchProductReview(
  data: productEditReviewData,
  id: number,
) {
  const response = await fetch(`https://dummyjson.com/products/${id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ price: data.price, stock: data.stock }),
  });

  if (!response.ok) {
    throw new Error("HTTP PATCH 요청 실패");
  }
}

export async function fetchDeleteProductReview(id: number) {
  const response = await fetch(`https://dummyjson.com/products/${id}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    throw new Error("HTTP DELETE 요청 실패");
  }
}
