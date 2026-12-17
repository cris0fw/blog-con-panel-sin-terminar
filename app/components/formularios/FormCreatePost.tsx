"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, SubmitHandler } from "react-hook-form";
import {
  Input,
  Button,
  ImageUpload,
  TextArea,
  Select,
} from "@/app/components/index";
import {
  type FormvaluePost,
  schemaFormPost,
} from "@/app/schemas/formCreatePost";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { CreatePostAction } from "@/app/actions/post/createPost";

interface CategoriesProps {
  id: string;
  name: string;
}

export const FormCreatePost = ({
  categories,
}: {
  categories: CategoriesProps[];
}) => {
  const [loading, setLoading] = useState(false);
  const {
    control,
    watch,
    register,
    setValue,
    handleSubmit,
    formState: { errors },
  } = useForm<FormvaluePost>({
    resolver: zodResolver(schemaFormPost),
    mode: "onBlur",
    defaultValues: {
      title: "",
      content: "",
      category: "",
      image: "",
    },
  });
  const router = useRouter();

  const onSubmit: SubmitHandler<FormvaluePost> = async (data) => {
    setLoading(true);

    try {
      await CreatePostAction(data);
      router.push("/posts/misPost");
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-200/80 shadow-sm p-6 sm:p-8">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        {/* Name */}

        <Input
          name="title"
          control={control}
          labelClassName="block text-sm font-semibold text-gray-700 mb-2"
          label="title post"
          type="text"
          error={errors.title}
          className="w-full px-3.5 py-2.5 bg-white border border-gray-300 text-gray-900 text-sm rounded-xl focus:ring-2 focus:ring-black focus:border-black transition-all outline-none"
        />

        <TextArea
          name="content"
          control={control}
          label="content post"
          error={errors.content}
          labelClassname="block text-sm font-semibold text-gray-700 mb-2"
          className="w-full px-3.5 py-2.5 bg-white border border-gray-300 text-gray-900 text-sm rounded-xl focus:ring-2 focus:ring-black focus:border-black transition-all outline-none min-h-[160px] resize-y"
        />

        {/* ACA IRIA EL SELECT CON LAS CATEGORIAS */}
        <Select categories={categories} registration={register("category")} />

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
          {loading ? "loading" : "crear post"}
        </Button>
      </form>
    </div>
  );
};
