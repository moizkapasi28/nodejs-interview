import z from "zod";

export const getAllProductsQuerySchema = z.object({
  page: z.string().optional().default("1"),
  limit: z.string().optional().default("10"),
});

export const getAllProductsSchema = z.object({
  query: getAllProductsQuerySchema,
});

export type GetAllProductssDto = z.infer<typeof getAllProductsQuerySchema>;

export const createNewProductBodySchema = z.object({
  name: z.string(),
  description: z.string(),
  price: z.number(),
});

export const createNewProductSchema = z.object({
  body: createNewProductBodySchema,
});

export type CreateNewProductDto = z.infer<typeof createNewProductBodySchema>;

export const getProductParamsSchema = z.object({
  id: z.string(),
});

export const getProductSchema = z.object({
  params: getProductParamsSchema,
});

export type GetProductDto = z.infer<typeof getProductParamsSchema>;

export const updateProductBodySchema = z.object({
  name: z.string().optional(),
  description: z.string().optional(),
  price: z.number().optional(),
});

export const updateProductSchema = z.object({
  params: getProductParamsSchema,
  body: updateProductBodySchema,
});

export type UpdateProductDto = z.infer<typeof updateProductSchema>;

export const deleteProductSchema = z.object({
  params: getProductParamsSchema,
});

export type DeleteProductDto = z.infer<typeof getProductParamsSchema>;
