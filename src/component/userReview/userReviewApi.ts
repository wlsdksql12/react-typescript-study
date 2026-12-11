import {
  userListReviewSchema,
  userReviewSchema,
  type userCreateReviewData,
  type userEditReviewData,
  type userListReviewData,
  type userReviewData,
} from "./userReview.schema";

export async function fetchGetUserReview(
  signal: AbortSignal,
): Promise<userListReviewData> {
  const response = await fetch("https://dummyjson.com/users?limit=20", {
    signal,
  });

  if (!response.ok) {
    throw new Error("HTTP GET 요청 실패");
  }

  const result: unknown = await response.json();

  const parsed = userListReviewSchema.safeParse(result);

  if (!parsed.success) {
    throw new Error("데이터 타입 검증 실패");
  }

  return parsed.data;
}

export async function fetchGetUserDetailReview(
  id: number,
  signal: AbortSignal,
): Promise<userReviewData> {
  const response = await fetch(`https://dummyjson.com/users/${id}`, { signal });

  if (!response.ok) {
    throw new Error("HTTP GET 요청 실패");
  }

  const result: unknown = await response.json();

  const parsed = userReviewSchema.safeParse(result);

  if (!parsed.success) {
    throw new Error("데이터 타입 검증 실패");
  }

  return parsed.data;
}

export async function fetchPostUserReview(
  data: userCreateReviewData,
): Promise<userReviewData> {
  const response = await fetch("https://dummyjson.com/users/add", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error("HTTP POST 요청 실패");
  }

  const result: unknown = await response.json();

  const parsed = userReviewSchema.safeParse(result);

  if (!parsed.success) {
    throw new Error("데이터 타입 검증 실패");
  }

  return parsed.data;
}

export async function fetchPatchUserReview({
  data,
  id,
}: {
  data: userEditReviewData;
  id: number;
}) {
  const response = await fetch(`https://dummyjson.com/users/${id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error("HTTP PATCH 요청 실패");
  }
}

export async function fetchDeleteUserReview(id: number) {
  const response = await fetch(`https://dummyjson.com/users/${id}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    throw new Error("HTTP DELETE 요청 실패");
  }
}
