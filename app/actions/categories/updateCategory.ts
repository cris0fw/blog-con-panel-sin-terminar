"use server";

import { requireAdmin } from "@/app/lib/auth-guard";
import { prisma } from "@/app/lib/prisma";
import { revalidatePath } from "next/cache";

interface UpdateCategoryProps {
  categoryId: string;
  name: string;
  icon: string;
  color: string;
}

export const UpdateCateogory = async ({
  categoryId,
  name,
  icon,
  color,
}: UpdateCategoryProps) => {
  await requireAdmin();

  const cleanName = name.trim();

  if (!cleanName) {
    return { error: "El nombre de la categoría es obligatorio." };
  }

  try {
    // 1. Verificamos que exista la categoría
    const category = await prisma.category.findUnique({
      where: { id: categoryId },
    });

    if (!category) {
      return { error: "La categoría no existe." };
    }

    // 2. Verificamos que no exista OTRA categoría con el mismo nombre
    const existingCategory = await prisma.category.findFirst({
      where: {
        name: cleanName,
        NOT: { id: categoryId },
      },
    });

    if (existingCategory) {
      return { error: "Ya existe otra categoría con este nombre." };
    }

    // 3. Actualizamos en Prisma incluyendo color e icono
    await prisma.category.update({
      where: { id: categoryId },
      data: {
        name: cleanName,
        categoryColor: color,
        categoryIcon: icon,
      },
    });

    // 4. Limpiamos la caché de la tabla de categorías
    revalidatePath("/admin/categories");

    return { success: true };
  } catch (error) {
    console.error("Error al actualizar categoría:", error);
    return { error: "Ocurrió un error al actualizar la categoría." };
  }
};
