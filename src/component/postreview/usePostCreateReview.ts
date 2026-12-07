import { useMutation, useQueryClient } from "@tanstack/react-query";
import { fetchPostReview } from "./postReviewApi";
import type { postReviewData } from "./postReview.schema";

export function usePostCreateReview() {
  const queryClient = useQueryClient();
  const postCreate = useMutation({
    mutationKey: ["posts"],
    mutationFn: async (item: postReviewData) => {
      await fetchPostReview(item);
    },
    onSuccess: (_data, variables) => {
      console.log(variables);
      queryClient.setQueryData<postReviewData[]>(["posts"], (oldPost) => {
        if (!oldPost) return oldPost;

        return [...oldPost, variables];
      });
    },
    onError: (error) => {
      console.error(error);
    },
  });

  return {
    postCreate,
  };
}
