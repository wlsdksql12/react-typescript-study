import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { useState } from "react";
import type { Post } from "./post.type";

function isPost(data: unknown): data is Post {
  console.log(data);
  console.log(typeof data);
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

export default function QueryPaginationReviewPractice() {
  const [pageNumber, setPageNumber] = useState(1);
  const post = useQuery({
    queryKey: ["posts", "page", pageNumber],
    staleTime: 120_000,
    gcTime: 180_000,
    refetchOnWindowFocus: false,
    retry: false,
    queryFn: async ({ signal }) => {
      const response = await fetch(
        `https://jsonplaceholder.typicode.com/posts?_page=${pageNumber}&_limit=5`,
        { signal },
      );

      if (!response.ok) {
        throw new Error("HTTP 요청 실패");
      }

      const result: unknown = await response.json();

      if (!isArray(result)) {
        throw new Error("데이터 타입 검증 실패");
      }

      return result;
    },
    placeholderData: keepPreviousData,
  });
  console.log(post);
  return (
    <div className="border box-border rounded-md p-4 w-full max-w-3xl ">
      <header>
        <p className="font-semibold mt-0">Query 페이지네이션 복습 실습</p>
      </header>
      {post.isPlaceholderData ? (
        <p>새 페이지 데이터를 불러오는 중입니다.</p>
      ) : null}
      {post.isPending ? (
        <p>게시글을 불러오는 중입니다.</p>
      ) : post.isError ? (
        <p>게시글을 불러오지 못했습니다.</p>
      ) : post.data.length === 0 ? (
        <p>게시글이 없습니다.</p>
      ) : (
        <>
          {post.data.map((prev) => (
            <div
              key={prev.id}
              className="border box-border rounded-md p-1 mb-2.5"
            >
              <div className="flex flex-col justify-between p-1 sm:flex-row gap-2">
                <span className="font-semibold min-w-0 wrap-anywhere">
                  {prev.title}
                </span>
                <span className="shrink-0 whitespace-nowrap">
                  ID: {prev.id}
                </span>
              </div>
              <p className="p-1 wrap-anywhere">{prev.body}</p>
            </div>
          ))}
          <div className="flex justify-center items-center gap-2.5">
            <button
              onClick={() => setPageNumber((prev) => prev - 1)}
              className="px-3 py-2 rounded-md border box-border enabled:bg-blue-600 enabled:text-white enabled:border-blue-700
            enabled:hover:cursor-pointer"
              disabled={pageNumber === 1}
            >
              이전
            </button>
            {pageNumber} / 3
            <button
              onClick={() => setPageNumber((prev) => prev + 1)}
              className="px-3 py-2 rounded-md border box-border enabled:bg-blue-600 enabled:text-white enabled:border-blue-700
            enabled:hover:cursor-pointer"
              disabled={
                pageNumber === 3 || post.isPending || post.isPlaceholderData
              }
            >
              다음
            </button>
          </div>
        </>
      )}
    </div>
  );
}
