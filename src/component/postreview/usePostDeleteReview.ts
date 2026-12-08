import { useMutation, useQueryClient } from "@tanstack/react-query";
import { fetchDeleteReview } from "./postReviewApi";
import type { postReviewData } from "./postReview.schema";

export function usePostDeleteReview(id: number | null) {
  const queryClient = useQueryClient();
  const postDelete = useMutation({
    mutationKey: ["postsReview"],
    networkMode: "always",
    mutationFn: (id: number) => fetchDeleteReview(id),
    onSuccess: (_data, variables) => {
      console.log("요청 성공");

      queryClient.setQueryData<postReviewData[]>(["postsReview"], (oldpost) => {
        if (!oldpost) return oldpost;

        return oldpost.filter((prev) => prev.id !== variables);
      });

      queryClient.removeQueries({
        queryKey: ["postsReview", "detail", variables],
        exact: true,
      });
    },
    onError: (error) => {
      console.log("요청 실패");
      console.error(error);
    },
  });

  return { postDelete };
}
