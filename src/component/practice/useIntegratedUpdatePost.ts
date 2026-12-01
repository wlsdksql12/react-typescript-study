import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import type { Post } from "./post.type";

export function useIntegratedUpdatePost() {
  const queryClient = useQueryClient();
  const [edit, setEdit] = useState({
    title: "",
    check: false,
  });
  const mutation = useMutation({
    mutationKey: ["posts", "detail"],
    mutationFn: async (id: number) => {
      const response = await fetch(
        `https://jsonplaceholder.typicode.com/posts/${id}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            title: edit.title.trim(),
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
          prev.id === variables ? { ...prev, title: edit.title.trim() } : prev,
        );
      });

      queryClient.setQueryData<Post>(
        ["posts", "detail", variables],
        (oldpost) => {
          if (!oldpost) return oldpost;

          return oldpost.id === variables
            ? { ...oldpost, title: edit.title.trim() }
            : oldpost;
        },
      );

      setEdit({ check: false, title: "" });
    },
    onError: (error) => {
      console.error(error);
    },
  });

  return {
    edit,
    setEdit,
    mutation,
  };
}
