import { z } from "zod";

export const schemaFormUpload = z.object({
  username: z.string(),

  image: z.string(),
});

export type FormValuesUploadthing = z.infer<typeof schemaFormUpload>;
