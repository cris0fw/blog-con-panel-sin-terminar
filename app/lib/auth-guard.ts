"use server";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/app/lib/auth";

//Esta funcion comprueba que el usuario este autenticado
export const requireAuth = async () => {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    redirect("/auth/login");
  }

  return session;
};

//Esta funcion comprueba que sea admin
export const requireAdmin = async () => {
  const session = await requireAuth();

  if (session?.user.role !== "ADMIN") {
    redirect("/forbidden");
  }

  return session;
};
