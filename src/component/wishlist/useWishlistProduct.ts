import { useQuery } from "@tanstack/react-query";
import { fetchGetProducts } from "./wishlistApi";

export function useProducts() {
  const products = useQuery({
    queryKey: ["products"],
    staleTime: 120_000,
    gcTime: 180_000,
    refetchOnWindowFocus: false,
    retry: false,
    queryFn: async ({ signal }) => {
      const result = await fetchGetProducts(signal);

      return result;
    },
  });

  return {
    products,
  };
}
