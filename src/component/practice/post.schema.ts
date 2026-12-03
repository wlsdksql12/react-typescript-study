import { z } from "zod";

export const postSchema = z.object({
  title: z.string().trim().min(2),
  body: z.string().trim().min(10),
  userId: z.number().min(1),
});
