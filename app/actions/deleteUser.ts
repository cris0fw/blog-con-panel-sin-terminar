"use server";

import { headers } from "next/headers";
import { auth } from "@/app/lib/auth";
import { prisma } from "../lib/prisma";
import { redirect } from "next/navigation";

export const DeleteUserFunction = async ({ userId }: { userId: string }) => {
  const headersList = await headers();

  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) throw new Error("Unathourized ");

  if (session.user.role !== "ADMIN") {
    throw new Error("FORBIDDEN");
  }

  if (session.user.id === userId) {
    throw new Error("No puedes borrarte a ti mismo");
  }

  try {
    await prisma.user.delete({
      where: {
        id: userId,
        role: "USER",
      },
    });

    if (session.user.id === userId) {
      await auth.api.signOut({
        headers: headersList,
      });
      redirect("/auth/login");
    }
  } catch (error) {
    if (error instanceof Error) {
      return { error: error.message };
    }

    return { error: "Internal server error" };
  }
};
