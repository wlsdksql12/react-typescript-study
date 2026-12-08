import { useQuery, useQueryClient } from "@tanstack/react-query";
import { fetchGetPostDetailReview } from "./postReviewApi";
import type { postReviewData } from "./postReview.schema";

export function usePostDetailReview(id: number) {
  const queryClient = useQueryClient();
  const post = useQuery({
    queryKey: ["postsReview", "detail", id],
    staleTime: 120_000,
    gcTime: 180_000,
    refetchOnWindowFocus: false,
    retry: false,
    queryFn: async ({}) => {
      if (id >= 1001) {
        const post = queryClient.getQueryData<postReviewData[]>([
          "postsReview",
        ]);
        const selectPost = post?.find((prev) => prev.id === id);

        if (!selectPost) {
          throw new Error("게시글이 존재하지 않습니다.");
        }

        return selectPost;
      } else {
        const result = fetchGetPostDetailReview(id);

        return result;
      }
    },
  });

  return {
    post,
  };
}
