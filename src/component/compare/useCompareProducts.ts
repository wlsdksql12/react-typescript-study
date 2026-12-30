import { useQuery } from "@tanstack/react-query";
import { fetchGetCompareProducts } from "./compareApi";

export function useCompareProducts() {
  const products = useQuery({
    queryKey: ["compare-products"],
    staleTime: 120_000,
    gcTime: 180_000,
    refetchOnWindowFocus: false,
    retry: false,
    queryFn: async ({ signal }) => {
      const result = fetchGetCompareProducts(signal);

      return result;
    },
  });

  return {
    products,
  };
}
