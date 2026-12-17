import { z } from "zod";

export const schemaLogin = z.object({
  email: z.email("Correo invalido").min(1, "El correo es obligatorio"),
  password: z.string().min(6, "La contraseña debe tener al menos 6 caracteres"),
});

export type FormValuesLogin = z.infer<typeof schemaLogin>;
