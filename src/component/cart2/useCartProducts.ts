import { useQuery } from "@tanstack/react-query";
import { fetchGetcartProduct } from "./cartProductApi";

export function useCartProducts() {
  const cartProducts = useQuery({
    queryKey: ["cart-products"],
    staleTime: 60_000,
    gcTime: 300_000,
    refetchOnWindowFocus: false,
    retry: false,
    queryFn: async ({ signal }) => {
      const result = await fetchGetcartProduct(signal);

      result.products = result.products.map((prev) =>
        prev.id === 20 ? { ...prev, stock: 0 } : prev,
      );

      return result;
    },
  });

  return {
    cartProducts,
  };
}
