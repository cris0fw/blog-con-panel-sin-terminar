"use server";
import { requireAdmin } from "@/app/lib/auth-guard";
import { prisma } from "@/app/lib/prisma";
import { redirect } from "next/navigation";

interface propsCategory {
  name: string;
  color: string;
  icon: string;
}

export const CreateCategory = async ({ name, color, icon }: propsCategory) => {
  await requireAdmin();

  const cleanName = name.trim();

  if (!cleanName) {
    return { error: "El nombre de la categoria es obligatorio" };
  }

  try {
    const existingCategory = await prisma.category.findFirst({
      where: { name: cleanName, categoryColor: color, categoryIcon: icon },
    });

    if (existingCategory) {
      return { error: "Ya existe una categoria con este nombre" };
    }

    await prisma.category.create({
      data: {
        name: cleanName,
        categoryColor: color,
        categoryIcon: icon,
      },
    });

    redirect("/admin/categories");
  } catch (error) {
    if (error instanceof Error) {
      console.log(error.message);
    }
  }
};
