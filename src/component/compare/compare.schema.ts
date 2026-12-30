import { z } from "zod";

export const compareProduct = z.object({
  id: z.number().min(1).int(),
  title: z.string().trim().min(1),
  price: z.number().multipleOf(0.01),
  stock: z.number().min(1).int().nonnegative(),
});

export type compareProductData = z.infer<typeof compareProduct>;

export const compareProducts = z.object({
  limit: z.number().int().nonnegative(),
  products: z.array(compareProduct),
  skip: z.number().int(),
  total: z.number().int().nonnegative(),
});

export type compareProductsData = z.infer<typeof compareProducts>;
