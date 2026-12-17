import { z } from "zod";

export const schemaRegister = z.object({
  name: z.string().min(1, "El nombre es obligatorio"),
  email: z.email("Correo invalido").min(1, "El correo es obligatorio"),
  password: z.string().min(6, "La contraseña debe tener al menos 6 caracteres"),
});

export type FormValuesRegister = z.infer<typeof schemaRegister>;
