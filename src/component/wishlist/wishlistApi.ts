import { products } from "./wishlist.schema";

export async function fetchGetProducts(signal: AbortSignal) {
  const response = await fetch("https://dummyjson.com/products?limit=20", {
    signal,
  });

  if (!response.ok) {
    throw new Error("HTTP GET 요청 실패");
  }

  const result: unknown = await response.json();

  const parsed = products.safeParse(result);

  if (!parsed.success) {
    throw new Error("데이터 검증 실패");
  }

  return parsed.data;
}
