import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import type { Post } from "./post.type";

interface PatchMutationProps {
  id: number;
  title: string;
}

export function useIntegratedUpdatePost(id: number) {
  const queryClient = useQueryClient();
  const [edit, setEdit] = useState({
    title: "",
    check: false,
  });
  const mutation = useMutation({
    mutationKey: ["posts", "detail", id],
    mutationFn: async ({ id, title }: PatchMutationProps) => {
      const response = await fetch(
        `https://jsonplaceholder.typicode.com/posts/${id}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            title: title,
          }),
        },
      );
      if (!response.ok) {
        throw new Error("HTTP 요청 실패");
      }
    },
    onSuccess: (_data, variables) => {
      console.log("성공!");

      queryClient.setQueryData<Post[]>(["posts"], (oldposts) => {
        if (!oldposts) return oldposts;

        return oldposts.map((prev) =>
          prev.id === variables.id ? { ...prev, title: variables.title } : prev,
        );
      });

      queryClient.setQueryData<Post>(
        ["posts", "detail", variables.id],
        (oldpost) => {
          if (!oldpost) return oldpost;

          return oldpost.id === variables.id
            ? { ...oldpost, title: variables.title }
            : oldpost;
        },
      );

      setEdit({ check: false, title: "" });
    },
    onError: (error) => {
      console.error(error);
      console.log("실패");
    },
  });

  return {
    edit,
    setEdit,
    mutation,
  };
}
