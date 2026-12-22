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

      return result;
    },
  });

  return {
    cartProducts,
  };
}
