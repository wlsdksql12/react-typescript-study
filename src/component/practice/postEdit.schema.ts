import { z } from "zod";

export const postEditSchema = z.object({
  title: z.string().trim().min(2, "제목을 2글자 이상 입력해 주세요."),
  id: z.number().nullable(),
});

export type PostEditFormData = z.infer<typeof postEditSchema>;
