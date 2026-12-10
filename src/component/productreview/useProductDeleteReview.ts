import { useMutation, useQueryClient } from "@tanstack/react-query";
import { fetchDeleteProductReview } from "./productReviewApi";
import type { productListReviewData } from "./productReview.schema";

export function useProductDeleteReview() {
  const queryClient = useQueryClient();

  const productDelete = useMutation({
    mutationKey: ["products"],
    networkMode: "always",
    mutationFn: async (id: number) => {
      if (id < 1001) await fetchDeleteProductReview(id);
    },
    onSuccess: (_data, variables) => {
      console.log("요청 성공");

      queryClient.setQueryData<productListReviewData>(
        ["products"],
        (oldProducts) => {
          if (!oldProducts) return oldProducts;

          const newProducts = oldProducts.products.filter(
            (prev) => prev.id !== variables,
          );

          return { ...oldProducts, products: [...newProducts] };
        },
      );
    },
    onError: (error) => {
      console.log("요청 실패");
      console.error(error);
    },
  });

  return {
    productDelete,
  };
}
