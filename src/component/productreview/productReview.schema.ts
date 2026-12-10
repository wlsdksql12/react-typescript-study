import { z } from "zod";

export const productReviewSchema = z.object({
  id: z.number(),
  title: z.string(),
  category: z.string(),
  price: z.number().multipleOf(0.01),
  stock: z.number(),
});

export type productReviewData = z.infer<typeof productReviewSchema>;

export const productListReviewSchema = z.object({
  products: z.array(productReviewSchema),
  total: z.number(),
  skip: z.number(),
  limit: z.number(),
});

export type productListReviewData = z.infer<typeof productListReviewSchema>;

export const productCreateReviewSchema = z.object({
  title: z.string().trim().min(2, "상품명을 2글자이상 입력해 주세요."),
  price: z
    .number()
    .positive("가격을 0.01 이상으로 입력해 주세요.")
    .multipleOf(0.01, "소수점을 둘째 자리까지만 입력할 수 있습니다.")
    .nullable(),
  stock: z
    .number()
    .min(0, "수량을 0이상으로 입력해 주세요.")
    .int("수량을 0이상으로 입력해 주세요.")
    .nullable(),
  category: z.string().trim().min(1, "카테고리를 선택해 주세요."),
});

export type productCreateReviewData = z.infer<typeof productCreateReviewSchema>;

export const productSearchReviewSchema = z.object({
  productName: z.string(),
  productCheck: z.boolean(),
  category: z.string(),
});

export type productSearchReviewData = z.infer<typeof productSearchReviewSchema>;

export const productEditReviewSchema = z.object({
  price: z
    .number()
    .positive("가격을 0.01 이상으로 입력해 주세요.")
    .multipleOf(0.01, "소수점을 둘째 자리까지만 입력할 수 있습니다."),
  stock: z
    .number()
    .min(0, "수량을 0이상으로 입력해 주세요.")
    .int("수량을 0이상으로 입력해 주세요."),
});

export type productEditReviewData = z.infer<typeof productEditReviewSchema>;
