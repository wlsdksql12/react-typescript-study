import { useQuery } from "@tanstack/react-query";
import { fetchGetUserReview } from "./userReviewApi";
import type { userListReviewData } from "./userReview.schema";

export function useUserReview() {
  const users = useQuery<userListReviewData>({
    queryKey: ["users"],
    staleTime: 120_000,
    gcTime: 300_000,
    refetchOnWindowFocus: false,
    retry: false,
    queryFn: async ({ signal }) => {
      // throw new Error("asdasd");
      const result = await fetchGetUserReview(signal);

      return result;
    },
  });

  return {
    users,
  };
}
