import { useMutation, useQueryClient } from "@tanstack/react-query";
import { fetchPatchReview } from "./postReviewApi";
import type { postEditReviewData, postReviewData } from "./postReview.schema";

export function usePostPatchReview(id: number) {
  const queryClient = useQueryClient();
  const postPatch = useMutation({
    mutationKey: ["postsReview", "detail", id],
    networkMode: "always",
    retry: false,
    mutationFn: async (data: postEditReviewData) => {
      await fetchPatchReview(data);
    },
    onSuccess: (_data, variables) => {
      console.log("요청 성공");
      console.log(variables);

      queryClient.setQueryData<postReviewData>(
        ["postsReview", "detail", variables.id],
        (oldpost) => {
          if (!oldpost) return oldpost;

          return { ...oldpost, title: variables.title };
        },
      );

      queryClient.setQueryData<postReviewData[]>(
        ["postsReview"],
        (oldposts) => {
          if (!oldposts) return oldposts;

          return oldposts.map((prev) =>
            prev.id === variables.id
              ? { ...prev, title: variables.title }
              : prev,
          );
        },
      );
    },
    onError: (error) => {
      console.log("요청 실패");
      console.error(error);
    },
  });

  return {
    postPatch,
  };
}
