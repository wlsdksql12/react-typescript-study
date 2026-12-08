import { useMutation, useQueryClient } from "@tanstack/react-query";
import { fetchPostReview } from "./postReviewApi";
import type { postReviewData } from "./postReview.schema";
import type { PostCreateFormData } from "../practice/postCreate.schema";

export function usePostCreateReview() {
  const queryClient = useQueryClient();
  const postCreate = useMutation({
    mutationKey: ["postsReview"],
    networkMode: "always",
    mutationFn: async (item: PostCreateFormData) => {
      await fetchPostReview(item);
    },
    onSuccess: (_data, variables) => {
      console.log(variables);
      queryClient.setQueryData<PostCreateFormData[]>(
        ["postsReview"],
        (oldPost) => {
          if (!oldPost) return oldPost;

          return [...oldPost, variables];
        },
      );
    },
    onError: (error) => {
      console.error(error);
    },
  });

  return {
    postCreate,
  };
}
