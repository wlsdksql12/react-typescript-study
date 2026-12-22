import { z } from "zod";

export const cartProduct = z.object({
  id: z.number().min(1).int(),
  title: z.string().trim().min(1),
  category: z.string().trim().min(1),
  price: z.number().int().multipleOf(0.01),
  stock: z.number().int(),
});

export type cartProductData = z.infer<typeof cartProduct>;

export const cartProducts = z.object({
  limit: z.number(),
  products: z.array(cartProduct),
  skip: z.number(),
  total: z.number(),
});

export type cartProductsData = z.infer<typeof cartProducts>;
