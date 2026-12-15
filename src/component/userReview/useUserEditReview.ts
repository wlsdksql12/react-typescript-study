import { useMutation, useQueryClient } from "@tanstack/react-query";
import { fetchPatchUserReview } from "./userReviewApi";
import type { userListReviewData, userReviewData } from "./userReview.schema";

export function useUserEditReview(id: number) {
  const queryClient = useQueryClient();

  const userEdit = useMutation({
    mutationKey: ["users", "detail", id],
    networkMode: "always",
    mutationFn: async ({ item, id }: { item: userReviewData; id: number }) => {
      if (id < 1001) await fetchPatchUserReview({ item, id });
    },
    onSuccess: (_data, variables) => {
      console.log("variables", variables);

      queryClient.setQueryData<userReviewData>(
        ["users", "detail", id],
        (oldUser) => {
          console.log(oldUser);
          if (!oldUser) return oldUser;

          return {
            ...oldUser,
            firstName: variables.item.firstName,
            lastName: variables.item.lastName,
            email: variables.item.email,
            age: variables.item.age,
            gender: variables.item.gender,
          };
        },
      );

      queryClient.setQueryData<userListReviewData>(["users"], (oldUsers) => {
        if (!oldUsers) return oldUsers;

        const newUserList = oldUsers.users.map((prev) => {
          return prev.id === variables.id
            ? {
                ...prev,
                firstName: variables.item.firstName,
                lastName: variables.item.lastName,
                email: variables.item.email,
                age: variables.item.age,
                gender: variables.item.gender,
              }
            : prev;
        });

        return { ...oldUsers, users: newUserList };
      });
    },
    onError: (error) => {
      console.error(error);
    },
  });

  return {
    userEdit,
  };
}
