import { z } from "zod";

export const postReviewSchema = z.object({
  userId: z.number(),
  id: z.number(),
  title: z.string().trim().min(2, "제목을 2글자 이상 입력해 주세요."),
  body: z.string().trim().min(10, "본문을 10글자 이상 입력해 주세요."),
});

export const postListReviewSchema = z.array(postReviewSchema);

export const postCreateReviewSchema = z.object({
  title: z.string().trim().min(2, "제목을 2글자 이상 입력해 주세요."),
  body: z.string().trim().min(10, "본문을 10글자 이상 입력해 주세요."),
});

export const postEditReviewSchema = z.object({
  title: z.string().trim().min(2, "제목을 2글자 이상 입력해 주세요."),
  id: z.number(),
});

export type postReviewData = z.infer<typeof postReviewSchema>;

export type postEditReviewData = z.infer<typeof postEditReviewSchema>;

export type postCreateReviewData = z.infer<typeof postCreateReviewSchema>;
