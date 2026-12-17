"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, SubmitHandler } from "react-hook-form";
import { Input, Button, Separador } from "@/app/components/index";
import {
  type FormValuesRegister,
  schemaRegister,
} from "@/app/schemas/formRegister";
import { authClient } from "@/app/lib/auth-client";
import { useState } from "react";
import { FaGithub, FaGoogle } from "react-icons/fa";
import Link from "next/link";
import { register } from "@/app/actions/register";
import { useRouter } from "next/navigation";

export const FormRegister = () => {
  const [loading, setLoading] = useState(false);
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValuesRegister>({
    resolver: zodResolver(schemaRegister),
    mode: "onBlur",
    defaultValues: {
      name: "",
      email: "",
      password: "",
    },
  });
  const router = useRouter();

  const onSubmit: SubmitHandler<FormValuesRegister> = async (data) => {
    setLoading(true);

    try {
      await authClient.signUp.email(
        {
          name: data.name,
          email: data.email,
          password: data.password,
          callbackURL: "/",
        },
        {
          onRequest: () => {
            setLoading(true);
          },
          onResponse: () => {
            setLoading(false);
          },
          onSuccess: () => {
            router.push("/");
          },
          onError: (error) => {
            console.log(error.error.message);
          },
        },
      );
      // await register(data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const signinWithGithub = async () => {
    await authClient.signIn.social({
      provider: "github",
      callbackURL: "/",
    });
  };

  const signinWithGoogle = async () => {
    await authClient.signIn.social({
      provider: "google",
      callbackURL: "/",
    });
  };

  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-8 shadow-2xl shadow-black/20 backdrop-blur">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        {/* Name */}

        <Input
          name="name"
          control={control}
          label="username"
          type="text"
          error={errors.name}
          className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white outline-none placeholder:text-slate-500 transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
        />

        {/* Email */}
        <Input
          name="email"
          control={control}
          label="email"
          type="text"
          error={errors.email}
          className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white outline-none placeholder:text-slate-500 transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
        />
        <Input
          name="password"
          control={control}
          label="password"
          type="password"
          error={errors.password}
          className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white outline-none placeholder:text-slate-500 transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
        />

        {/* Terms */}
        <div className="flex items-start gap-3 pt-1">
          <input
            id="terms"
            type="checkbox"
            className="mt-1 h-4 w-4 rounded border-slate-700 bg-slate-950 text-indigo-600 focus:ring-indigo-500"
          />

          <label htmlFor="terms" className="text-xs leading-5 text-slate-400">
            Acepto los términos y condiciones del servicio.
          </label>
        </div>

        {/* Button */}
        <Button
          type="submit"
          className="w-full rounded-xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-600/20 transition hover:bg-indigo-500 active:scale-[0.98]"
          disabled={loading}
        >
          {loading ? "loading" : "crear cuenta"}
        </Button>

        <Separador />
        <div className="grid grid-cols-2 gap-3">
          <Button
            type="button"
            onClick={signinWithGithub}
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm font-medium text-white transition hover:bg-slate-800 active:scale-[0.98]"
          >
            <FaGithub /> GitHub
          </Button>
          <Button
            type="button"
            onClick={signinWithGoogle}
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm font-medium text-white transition hover:bg-slate-800 active:scale-[0.98]"
          >
            <FaGoogle /> Google
          </Button>
        </div>
      </form>

      {/* Login */}
      <div className="mt-6 border-t border-slate-800 pt-6 text-center">
        <p className="text-sm text-slate-400">
          ¿Ya tenés una cuenta?{" "}
          <Link
            href="/auth/login"
            className="font-medium text-indigo-400 transition hover:text-indigo-300"
          >
            Iniciar sesión
          </Link>
        </p>
      </div>
    </div>
  );
};
