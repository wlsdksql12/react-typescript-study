import { z } from "zod";

export const postCreateSchema = z.object({
  title: z.string().trim().min(2, "제목을 2글자 이상 입력해 주세요."),
  body: z.string().trim().min(10, "본문을 10글자 이상 입력해 주세요."),
});

export type PostCreateFormData = z.infer<typeof postCreateSchema>;
