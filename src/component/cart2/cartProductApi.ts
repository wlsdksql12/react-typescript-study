import { cartProducts } from "./cartProduct.schema";

export async function fetchGetcartProduct(signal: AbortSignal) {
  const response = await fetch("https://dummyjson.com/products?limit=20", {
    signal,
  });

  if (!response.ok) {
    throw new Error("HTTP GET 요청 요류");
  }

  const result: unknown = await response.json();

  const parsed = cartProducts.safeParse(result);
  if (!parsed.success) {
    throw new Error("데이터 타입 검증 실패");
  }

  return parsed.data;
}
