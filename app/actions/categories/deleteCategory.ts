"use server";

import { prisma } from "@/app/lib/prisma";
import { requireAdmin } from "@/app/lib/auth-guard";

interface categoryProps {
  categoryId: string;
}

export const deleteCategory = async ({ categoryId }: categoryProps) => {
  await requireAdmin();

  if (!categoryId) {
    return { error: "El id de la categoria es obligatorio" };
  }

  try {
    await prisma.category.delete({
      where: {
        id: categoryId,
      },
    });

    return { success: true };
  } catch (error) {
    if (error instanceof Error) {
      console.log(error.message);
    }
  }
};
