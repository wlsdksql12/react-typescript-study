import type { userListReviewData } from "./userReview.schema";

export async function fetchGetUserReview(
  signal: AbortSignal,
): Promise<userListReviewData[]> {
  const response = await fetch("https://dummyjson.com/users?limit=20", {
    signal,
  });

  if (!response.ok) {
    throw new Error("HTTP GET 요청 실패");
  }
}
