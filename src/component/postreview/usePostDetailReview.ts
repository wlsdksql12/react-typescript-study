import { useQuery } from "@tanstack/react-query";
import { fetchGetPostDetailReview } from "./postReviewApi";

export function usePostDetailReview(id: number) {
  const post = useQuery({
    queryKey: ["postsReview", "detail", id],
    staleTime: 120_000,
    gcTime: 180_000,
    refetchOnWindowFocus: false,
    retry: false,
    queryFn: async ({}) => {
      const result = fetchGetPostDetailReview(id);

      return result;
    },
  });

  return {
    post,
  };
}
