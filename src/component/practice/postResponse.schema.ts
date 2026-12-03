import { z } from "zod";
export const postResponseSchema = z.object({
  userId: z.number(),
  id: z.number(),
  title: z.string(),
  body: z.string(),
});

export const postListResponseSchema = z.array(postResponseSchema);

export type PostResponse = z.infer<typeof postResponseSchema>;
