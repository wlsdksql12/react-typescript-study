import { useQuery } from "@tanstack/react-query";
import { fetchGetPostReview } from "./postReviewApi";

export function usePostReview() {
  const posts = useQuery({
    queryKey: ["posts"],
    staleTime: 120_000,
    gcTime: 180_000,
    refetchOnWindowFocus: false,
    retry: false,
    queryFn: async ({ signal }) => {
      const result = await fetchGetPostReview(signal);

      return result;
    },
  });

  return {
    posts,
  };
}
