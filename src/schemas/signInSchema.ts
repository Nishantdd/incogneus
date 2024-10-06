import { z } from 'zod';

export const singInSchema = z.object({
    identified: z.string(),
    password: z.string()
})