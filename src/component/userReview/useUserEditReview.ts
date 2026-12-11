import { useMutation, useQueryClient } from "@tanstack/react-query";
import { fetchPatchUserReview } from "./userReviewApi";
import type {
  userEditReviewData,
  userListReviewData,
  userReviewData,
} from "./userReview.schema";

export function useUserEditReview(id: number) {
  const queryClient = useQueryClient();

  const userEdit = useMutation({
    mutationKey: ["users", "detail", id],
    networkMode: "always",
    mutationFn: async ({
      data,
      id,
    }: {
      data: userEditReviewData;
      id: number;
    }) => {
      await fetchPatchUserReview({ data, id });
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
            firstName: variables.data.editFirstName,
            lastName: variables.data.editLastName,
            email: variables.data.editEmail,
            age: variables.data.editAge,
            gender: variables.data.editGender,
          };
        },
      );

      queryClient.setQueryData<userListReviewData>(["users"], (oldUsers) => {
        if (!oldUsers) return oldUsers;

        const newUserList = oldUsers.users.map((prev) => {
          return prev.id === variables.id
            ? {
                ...prev,
                firstName: variables.data.editFirstName,
                lastName: variables.data.editLastName,
                email: variables.data.editEmail,
                age: variables.data.editAge,
                gender: variables.data.editGender,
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
