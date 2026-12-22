import { z } from "zod";

export const cartProduct = z.object({
  id: z.number(),
  title: z.string(),
  category: z.string(),
  price: z.number(),
  stock: z.number(),
});

export type cartProductData = z.infer<typeof cartProduct>;

export const cartProducts = z.object({
  limit: z.number(),
  products: z.array(cartProduct),
  skip: z.number(),
  total: z.number(),
});

export type cartProductsData = z.infer<typeof cartProducts>;
