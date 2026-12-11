import { useMutation, useQueryClient } from "@tanstack/react-query";
import { fetchPostUserReview } from "./userReviewApi";
import type { userListReviewData, userReviewData } from "./userReview.schema";

export function useUserCreateReview() {
  const queryClient = useQueryClient();

  const userCreate = useMutation({
    mutationKey: ["users"],
    networkMode: "always",
    mutationFn: async (data: userReviewData) => {
      await fetchPostUserReview(data);
    },
    onSuccess: (_data, variables) => {
      console.log("variables", variables);

      queryClient.setQueryData<userListReviewData>(["users"], (oldUsers) => {
        if (!oldUsers) return oldUsers;

        return { ...oldUsers, users: [...oldUsers.users, variables] };
      });
    },
    onError: (error) => {
      console.error(error);
    },
  });

  return {
    userCreate,
  };
}
