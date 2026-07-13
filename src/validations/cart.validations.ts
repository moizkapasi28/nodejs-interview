import z from "zod";

export const addToCartBodyschema = z.object({
  id: z.string(),
  quantity: z
    .number()
    .min(1, "Quantity must be at least 1")
    .max(10, "Quantity must be at most 10"),
});

export const addToCartSchema = z.object({
  body: addToCartBodyschema,
});

export type addToCartPRoductDto = z.infer<typeof addToCartBodyschema>;
