import { useMutation, useQueryClient } from "@tanstack/react-query";
import { fetchPatchProductReview } from "./productReviewApi";
import type {
  productEditReviewData,
  productListReviewData,
} from "./productReview.schema";

export function useProductPatchReview() {
  const queryClient = useQueryClient();
  const productPatch = useMutation({
    mutationKey: ["products"],
    networkMode: "always",
    mutationFn: async ({
      data,
      id,
    }: {
      data: productEditReviewData;
      id: number;
    }) => {
      if (id < 1000) {
        await fetchPatchProductReview(data, id);
      }
    },
    onSuccess: (_data, variables) => {
      console.log("요청 성공");
      console.log(variables);

      queryClient.setQueryData<productListReviewData>(
        ["products"],
        (oldProducts) => {
          if (!oldProducts) return oldProducts;
          console.log("oldProducts", oldProducts);
          console.log("variables", variables.id);

          const products = oldProducts.products.map((prev) => {
            return prev.id === variables.id
              ? {
                  ...prev,
                  price: variables.data.price,
                  stock: variables.data.stock,
                }
              : prev;
          });

          return { ...oldProducts, products: [...products] };
        },
      );
    },
    onError: (error) => {
      console.log(error);
    },
  });

  return {
    productPatch,
  };
}
