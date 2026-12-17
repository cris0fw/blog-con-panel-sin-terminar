import { z } from "zod";

export const schemaCategories = z.object({
  name: z.string("Nombre de categoria invalida").min(4, "MInimo 4 caracteres"),
  icon: z.string(),
  color: z.string(),
});

export type FormValuesCategories = z.infer<typeof schemaCategories>;
