"use server";

import { requireAuth } from "@/app/lib/auth-guard";
import { prisma } from "@/app/lib/prisma";
import { redirect } from "next/navigation";

interface DataProps {
  username: string;
  image: string;
}

export const updateProfileUser = async ({ username, image }: DataProps) => {
  const user = await requireAuth();

  const userId = user.session.userId;

  try {
    const updatedUser = await prisma.user.update({
      where: {
        id: userId,
      },
      data: {
        name: username,
        image,
      },
    });

    console.log("USUARIO ACTUALIZADO:", updatedUser);
  } catch (error) {
    console.error("ERROR ACTUALIZANDO PERFIL:", error);
    throw error;
  }

  redirect("/profile");
};
