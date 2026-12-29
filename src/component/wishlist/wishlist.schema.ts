import { z } from "zod";

export const product = z.object({
  id: z.number().min(1).int(),
  category: z.string().trim().min(1),
  title: z.string().trim().min(1),
  price: z.number().multipleOf(0.01),
  stock: z.number().int().nonnegative(),
});

export type productData = z.infer<typeof product>;

export const products = z.object({
  limit: z.number().int().nonnegative(),
  products: z.array(product),
  skip: z.number().int().nonnegative(),
  total: z.number().int().nonnegative(),
});

export type productsData = z.infer<typeof products>;
