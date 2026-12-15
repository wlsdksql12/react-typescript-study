import { useQuery, useQueryClient } from "@tanstack/react-query";
import { fetchGetUserDetailReview } from "./userReviewApi";
import type { userListReviewData } from "./userReview.schema";

export function useUserDetailReview(id: number) {
  const queryClient = useQueryClient();

  const userDetail = useQuery({
    queryKey: ["users", "detail", id],
    staleTime: 120_000,
    gcTime: 300_000,
    refetchOnWindowFocus: false,
    retry: false,
    networkMode: "always",
    queryFn: async ({ signal }) => {
      if (id < 1001) {
        const result = await fetchGetUserDetailReview(id, signal);

        return result;
      } else {
        const users = queryClient.getQueryData<userListReviewData>(["users"]);
        const user = users?.users.find((prev) => prev.id === id);

        if (!user) {
          throw new Error("회원 정보가 존재하지 않습니다.");
        }

        return user;
      }
    },
  });

  return {
    userDetail,
  };
}
