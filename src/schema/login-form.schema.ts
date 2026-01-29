import {z} from "zod";

export const loginFormSchema = z.object({
  email: z.string().email(),
  password: z.string().min(4, 'Min 4 characters'),
})

export type LoginFormSchema = z.infer<typeof loginFormSchema>