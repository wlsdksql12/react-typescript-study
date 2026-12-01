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

function isArray(data: unknown): data is Post[] {
  if (!Array.isArray(data)) return false;

  return data.every(isPost);
}

export function useIntegratedPosts() {
  const post = useQuery({
    queryKey: ["posts"],
    staleTime: 120_000,
    gcTime: 180_000,
    queryFn: async ({ signal }) => {
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/posts?_limit=5",
        { signal },
      );

      if (!response.ok) {
        throw new Error("HTTP 요청 실패");
      }

      const result: unknown = await response.json();

      if (!isArray(result)) {
        throw new Error("데이터 검증 실패");
      }

      return result;
    },
  });

  return {
    post,
  };
}
