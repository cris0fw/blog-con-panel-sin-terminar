import { z } from "zod";

export const schemaFormPost = z.object({
  title: z.string(),
  content: z.string(),
  category: z.string(),
  image: z.string(),
});

export type FormvaluePost = z.infer<typeof schemaFormPost>;
