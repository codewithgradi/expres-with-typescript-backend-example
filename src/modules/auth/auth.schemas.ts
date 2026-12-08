import * as z from 'zod';

export const registerScheama = z.object({
    name:z.string().min(1,'Name is required'),
    email:z.email('Invalid email address'),
    password:z.string().min(8,'password must be at leatst 8 chararcters'),
})
export const loginSchema = z.object({
    email:z.email('Invalid email address'),
    password:z.string().min(1,'Password is required')
})

export type RegisterInput = z.infer<typeof registerScheama>;
export type LoginInput = z.infer<typeof loginSchema>;
