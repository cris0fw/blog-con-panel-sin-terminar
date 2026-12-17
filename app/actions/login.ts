"use server";
import { FormValuesLogin } from "@/app/schemas/formLogin";
import { auth } from "../lib/auth";
import { redirect } from "next/navigation";

export const login = async (data: FormValuesLogin) => {
  try {
    const res = await auth.api.signInEmail({
      body: { email: data.email, password: data.password },
    });
  } catch (error) {
    console.error(error);
    return { error: "Ups! Algo salió mal registrándose" };
  }
  redirect("/");
};
