import { compareProducts } from "./compare.schema";

export async function fetchGetCompareProducts(signal: AbortSignal) {
  const response = await fetch("https://dummyjson.com/products?limit=20", {
    signal,
  });

  if (!response.ok) {
    throw new Error("HTTP GET 요청 실패");
  }

  const result: unknown = await response.json();

  const parsed = compareProducts.safeParse(result);

  if (!parsed.success) {
    throw new Error("데이터 타입 검증 실패");
  }

  return parsed.data;
}
