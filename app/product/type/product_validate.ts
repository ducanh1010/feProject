import { z } from 'zod';

export const productSchema = z.object({
    name: z
        .string()
        .min(3, 'Name must be at least 3 characters')
        .max(100, 'Name must be at most 100 characters'),

    price: z
        .number()
        .min(1, 'Price must be greater than 0'),

    description: z
        .string()
        .min(10, 'Description must be at least 10 characters'),
});

export type ProductForm = z.infer<typeof productSchema>;