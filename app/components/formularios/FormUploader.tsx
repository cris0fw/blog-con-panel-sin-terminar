"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, SubmitHandler } from "react-hook-form";
import { Input, Button, ImageUpload } from "@/app/components/index";
import {
  type FormValuesUploadthing,
  schemaFormUpload,
} from "@/app/schemas/FormUploadthing";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { updateProfileUser } from "@/app/actions/UpdateProfile";

export const FormUploadthing = () => {
  const [loading, setLoading] = useState(false);
  const {
    control,
    watch,
    setValue,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValuesUploadthing>({
    resolver: zodResolver(schemaFormUpload),
    mode: "onBlur",
    defaultValues: {
      username: "",
      image: "",
    },
  });
  const router = useRouter();

  const onSubmit: SubmitHandler<FormValuesUploadthing> = async (data) => {
    setLoading(true);

    try {
      await updateProfileUser(data);
      console.log(data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-8 shadow-2xl shadow-black/20 backdrop-blur">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        {/* Name */}

        <Input
          name="username"
          control={control}
          label="username"
          type="text"
          error={errors.username}
        />

        <ImageUpload
          value={watch("image")}
          onChange={(url) => setValue("image", url)}
        />

        {/* Button */}
        <Button
          type="submit"
          className="w-full rounded-xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-600/20 transition hover:bg-indigo-500 active:scale-[0.98]"
          disabled={loading}
        >
          {loading ? "loading" : "crear cuenta"}
        </Button>
      </form>
    </div>
  );
};
