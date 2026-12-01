import { useQuery } from "@tanstack/react-query";
import type { Post } from "./post.type";

function isPost(data: unknown): data is Post {
  if (typeof data !== "object" || data === null) return false;

  return (
    "userId" in data &&
    "id" in data &&
    "title" in data &&
    "body" in data &&
    typeof data.userId === "number" &&
    typeof data.id === "number" &&
    typeof data.title === "string" &&
    typeof data.body === "string"
  );
}

export function useIntegratedPostDetail(id: number) {
  const post = useQuery({
    queryKey: ["posts", "detail", id],
    staleTime: 120_000,
    gcTime: 180_000,
    refetchOnWindowFocus: false,
    retry: false,
    enabled: id ? true : false,
    queryFn: async ({ signal }) => {
      const response = await fetch(
        `https://jsonplaceholder.typicode.com/posts/${id}`,
        { signal },
      );

      if (!response.ok) {
        throw new Error("HTTP 요청 실패");
      }

      const result: unknown = await response.json();

      if (!isPost(result)) {
        throw new Error("데이터 타입 검증");
      }

      return result;
    },
  });

  return {
    post,
  };
}
