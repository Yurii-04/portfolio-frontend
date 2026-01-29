import {z} from "zod"

export const contactFormSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  email: z.string().email(),
  message: z.string().optional(),
})

export type ContactForm = z.infer<typeof contactFormSchema>