import { cartProducts } from "./cartProduct.schema";

export async function fetchGetcartProduct(signal: AbortSignal) {
  const response = await fetch("https://dummyjson.com/products?limit=20", {
    signal,
  });

  if (!response.ok) {
    throw new Error("상품을 불러오지 못했습니다.");
  }

  const result: unknown = await response.json();

  const parsed = cartProducts.safeParse(result);
  if (!parsed.success) {
    throw new Error("상품 데이터 형식이 올바르지 않습니다.");
  }

  return parsed.data;
}
