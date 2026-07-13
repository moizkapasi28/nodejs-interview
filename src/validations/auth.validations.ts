import { z } from "zod";
export const registerBodySchema = z.object({
  fullName: z.string(),
  email: z.string(),
  password: z.string(),
});

export const registerSchema = z.object({
  body: registerBodySchema,
});

export type RegisterDto = z.infer<typeof registerBodySchema>;

export const loginBodySchema = z.object({
  email: z.string(),
  password: z.string(),
});

export const loginSchema = z.object({
  body: loginBodySchema,
});

export type LoginDto = z.infer<typeof loginBodySchema>;
