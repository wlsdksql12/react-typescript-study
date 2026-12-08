import type { PostCreateFormData } from "../practice/postCreate.schema";
import {
  postCreateReviewSchema,
  postListReviewSchema,
  postReviewSchema,
  type postEditReviewData,
  type postReviewData,
} from "./postReview.schema";

// 게시글 목록 API
export async function fetchGetPostReview(
  signal: AbortSignal,
): Promise<postReviewData[]> {
  const response = await fetch(
    "https://jsonplaceholder.typicode.com/posts?_limit=5",
    { signal },
  );

  if (!response.ok) {
    throw new Error("HTTP GET 요청 실패");
  }

  const result: unknown = await response.json();

  const parsed = postListReviewSchema.safeParse(result);

  if (!parsed.success) {
    throw new Error("데이터 타입 검증 실패");
  }

  return parsed.data;
}

// 게시글 상세 정보 API
export async function fetchGetPostDetailReview(id: number) {
  const response = await fetch(
    `https://jsonplaceholder.typicode.com/posts/${id}`,
  );

  if (!response.ok) {
    throw new Error("HTTP 요청 실패");
  }

  const result: unknown = await response.json();

  const parsed = postReviewSchema.safeParse(result);

  if (!parsed.success) {
    throw new Error("데이터 타입 검증 실패");
  }

  return parsed.data;
}

// 게시글 등록 API
export async function fetchPostReview(item: PostCreateFormData) {
  const response = await fetch("https://jsonplaceholder.typicode.com/posts", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(item),
  });

  if (!response.ok) {
    throw new Error("HTTP POST 요청 실패");
  }

  const result: unknown = await response.json();

  const parsed = postCreateReviewSchema.safeParse(result);

  if (!parsed.success) {
    throw new Error("게시글 등록 데이터 검증 실패");
  }

  return parsed.data;
}

// 게시글 수정 API
export async function fetchPatchReview(data: postEditReviewData) {
  const response = await fetch(
    `https://jsonplaceholder.typicode.com/posts/${data.id}`,
    {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ title: data.title }),
    },
  );

  if (!response.ok) {
    throw new Error("HTTP PATCH 요청 실패");
  }

  return response;
}

// 게시글 삭제 API
export async function fetchDeleteReview(id: number) {
  const response = await fetch(
    `https://jsonplaceholder.typicode.com/posts/${id}`,
    {
      method: "DELETE",
    },
  );

  if (!response.ok) {
    throw new Error("HTTP 요청 실패");
  }
}
