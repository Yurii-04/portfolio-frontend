import {z} from "zod";

export const imageSchema = z.object({
  url: z.string().url("Некоректне посилання"),
  alt: z.string().min(1, "Альтернативний текст обов'язковий"),
});

export const projectSchema = z.object({
  title: z.string().min(3, "Min 3 characters"),
  description: z.string().min(10, "Min 10 characters"),
  aboutProject: z.string().min(20, "Min 20 characters"),
  technologies: z.array(z.string()).min(1, "min 1 technology"),
  images: z.array(z.object({
    url: z.string().url("Невірний формат URL"),
    alt: z.string().min(1, "Alt обов'язковий")
  })).min(1, "Додайте хоча б одне зображення"),
  coverIndex: z.number().min(0),
  features: z.array(z.string()).min(1, "Min 1 feature"),
  liveUrl: z.string().url().optional().or(z.literal("")),
  githubUrl: z.string().url().optional().or(z.literal("")),
  date: z.string().min(1, "Date is required"),
  role: z.string().min(2, "Enter role"),
});

export type ProjectFormValues = z.infer<typeof projectSchema>;