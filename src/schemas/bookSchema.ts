import { z } from "zod";

export const bookSchema = z.object({
  title: z.string().min(2, "Title must be at least 2 characters"),
  author: z.string().min(2, "Author must be at least 2 characters"),
  publishedYear: z.number().min(1800).max(new Date().getFullYear()).optional(),
  genre: z.string().min(2).optional(),
});

export const updateBookSchema = bookSchema.partial();