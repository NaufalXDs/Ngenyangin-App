import { z } from 'zod';

export const loginSchema = z.object({
  email: z.string().min(1, 'Email or username is required'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
});

export const registerSchema = z.object({
  name: z.string().min(3, 'Name must be at least 3 characters').regex(/^[a-zA-Z0-9_]+$/, 'Name can only contain letters, numbers, and underscores'),
  username: z.string().min(2, 'Username must be at least 2 characters'),
  email: z.string().email('Invalid email address format'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
});

export const profileSchema = z.object({
  name: z.string().min(3, 'Name must be at least 3 characters').regex(/^[a-zA-Z0-9_]+$/, 'Name can only contain letters, numbers, and underscores'),
  username: z.string().min(2, 'Username must be at least 2 characters'),
  email: z.string().email('Invalid email address format'),
  currentPassword: z.string().min(8).optional(),
  newPassword: z.string().min(8).optional(),
  confirmPassword: z.string().min(8).optional(),
}).refine(
  (data) => !data.newPassword || data.newPassword.length >= 8,
  { message: 'New password must be at least 8 characters', path: ['newPassword'] }
).refine(
  (data) => !data.newPassword || data.currentPassword,
  { message: 'Current password is required to change password', path: ['currentPassword'] }
).refine(
  (data) => !data.newPassword || data.newPassword === data.confirmPassword,
  { message: 'Passwords do not match', path: ['confirmPassword'] }
);
