"use server";
import { FormValuesRegister } from "@/app/schemas/formRegister";
import { auth } from "../lib/auth";
import { redirect } from "next/navigation";

export const register = async (data: FormValuesRegister) => {
  try {
    await auth.api.signUpEmail({
      body: { name: data.name, email: data.email, password: data.password },
    });
  } catch (error) {
    console.error(error);
    return { error: "Ups! Algo salió mal registrándose" };
  }
  redirect("/");
};
