import { z } from "zod";

export const productReviewSchema = z.object({
  id: z.number(),
  title: z.string(),
  category: z.string(),
  price: z.number().multipleOf(0.01),
  stock: z.number(),
});

export const productListReviewSchema = z.object({
  products: z.array(productReviewSchema),
  total: z.number(),
  skip: z.number(),
  limit: z.number(),
});

export type productReviewData = z.infer<typeof productReviewSchema>;

export const productCreateReviewSchema = z.object({
  title: z.string().trim().min(2, "상품명을 2글자이상 입력해 주세요."),
  price: z.number().min(0, "가격을 0보다 크게 입력해 주세요."),
  stock: z.number().min(0, "수량을 0보다 크게 입력해 주세요."),
  category: z.string(),
});

export type productCreateReviewData = z.infer<typeof productCreateReviewSchema>;

export const productSearchReviewSchema = z.object({
  productName: z.string(),
  productCheck: z.boolean(),
});

export type productSearchReviewData = z.infer<typeof productSearchReviewSchema>;
