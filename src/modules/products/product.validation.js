import { z } from 'zod';

export const ProductSchema = z.object({
  name: z.string().min(2),
  price: z.number().positive(),
});
