import { useQuery } from "@tanstack/react-query";
import { fetchGetProductReview } from "./productReviewApi";

export function useProductReview() {
  const products = useQuery({
    queryKey: ["products"],
    staleTime: 120_000,
    gcTime: 180_000,
    refetchOnWindowFocus: false,
    retry: false,
    queryFn: async () => {
      const result = await fetchGetProductReview();

      return result;
    },
  });

  return {
    products,
  };
}
