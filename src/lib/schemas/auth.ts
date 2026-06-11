import { z } from 'zod';

export const loginSchema = z.object({
	email: z.email('Please enter a valid email.'),
	password: z.string().min(1, 'Password is required.')
});

export const registerSchema = z.object({
	name: z.string().min(1, 'Name is required.'),
	email: z.email('Please enter a valid email.'),
	password: z.string().min(8, 'Password must be at least 8 characters long.')
});

export const emailSchema = z.object({
	email: z.email('Please enter a valid email.')
});

export type TLoginSchema = z.infer<typeof loginSchema>;
export type TRegisterSchema = z.infer<typeof registerSchema>;
export type TEmailSchema = z.infer<typeof emailSchema>;
