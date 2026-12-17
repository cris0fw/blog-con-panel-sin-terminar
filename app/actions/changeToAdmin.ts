"use server";

import { headers } from "next/headers";
import { auth } from "../lib/auth";
import { prisma } from "../lib/prisma";

interface PropsAdmin {
  userId: string;
  role: "USER" | "ADMIN";
}

export const ChangeToAdmin = async ({ userId, role }: PropsAdmin) => {
  const headerList = await headers();

  const session = await auth.api.getSession({
    headers: headerList,
  });

  if (!session) {
    throw new Error("No autorizado");
  }

  if (session.user.role !== "ADMIN") {
    throw new Error("Solo el admin puede cambiar el rol");
  }

  //No permitimos que el admin pueda cambiar su propio rol
  if (session.user.id === userId) {
    throw new Error("El admin no puede cambiar su propio rol");
  }

  try {
    const user = await prisma.user.findUnique({
      where: {
        id: userId,
      },
    });

    if (!user) {
      throw new Error("Usuario no encontrado");
    }

    await prisma.user.update({
      where: {
        id: userId,
      },
      data: {
        role,
      },
    });

    return {
      success: true,
    };
  } catch (error) {
    if (error instanceof Error) {
      console.log(error.message);
    }

    return {
      error: "Se cayo el servidor",
    };
  }
};
