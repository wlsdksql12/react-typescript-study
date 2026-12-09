import { useMutation, useQueryClient } from "@tanstack/react-query";
import { fetchPostProductReview } from "./productReviewApi";
import type {
  productListReviewData,
  productReviewData,
} from "./productReview.schema";

export function useProductCreateReview() {
  const queryClient = useQueryClient();

  const productCreate = useMutation({
    mutationKey: ["products"],
    networkMode: "always",
    mutationFn: async (data: productReviewData) => {
      await fetchPostProductReview(data);
    },
    onSuccess: (_data, variables) => {
      console.log(variables);

      queryClient.setQueryData<productListReviewData>(
        ["products"],
        (oldProducts) => {
          console.log(oldProducts);
          if (!oldProducts) return oldProducts;

          oldProducts.products.push(variables);

          return oldProducts;
        },
      );
    },
    onError: (error) => {
      console.error(error);
    },
  });

  return {
    productCreate,
  };
}
