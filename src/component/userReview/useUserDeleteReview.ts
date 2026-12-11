import { useMutation, useQueryClient } from "@tanstack/react-query";
import { fetchDeleteUserReview } from "./userReviewApi";
import type { userListReviewData } from "./userReview.schema";

export function useUserDeleteReview() {
  const queryClient = useQueryClient();
  const userDelete = useMutation({
    mutationKey: ["users"],
    networkMode: "always",
    mutationFn: async (id: number) => {
      if (id < 1001) await fetchDeleteUserReview(id);
    },
    onSuccess: (_data, variables) => {
      console.log("variables", variables);

      queryClient.setQueryData<userListReviewData>(["users"], (oldUsers) => {
        if (!oldUsers) return oldUsers;

        const newOldUsers = oldUsers.users.filter(
          (prev) => prev.id !== variables,
        );

        return { ...oldUsers, users: newOldUsers };
      });

      queryClient.removeQueries({
        queryKey: ["users", "detail", variables],
        exact: true,
      });
    },
  });

  return {
    userDelete,
  };
}
