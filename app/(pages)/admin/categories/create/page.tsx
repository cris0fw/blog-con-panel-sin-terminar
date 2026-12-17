"use client";
import { useForm, SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  type FormValuesCategories,
  schemaCategories,
} from "@/app/schemas/formCategories";
import { Input, ImageUpload, InputColor } from "@/app/components/index";
import { useState } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { CreateCategory } from "@/app/actions/categories/createCategory";
import { useRouter } from "next/navigation";

const CreatedCategory = () => {
  const {
    control,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<FormValuesCategories>({
    resolver: zodResolver(schemaCategories),
    mode: "onBlur",
    defaultValues: {
      name: "",
      color: "",
      icon: "",
    },
  });
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const onSubmit: SubmitHandler<FormValuesCategories> = async (data) => {
    setLoading(true);
    try {
      await CreateCategory(data);

      router.push("/admin/categories");
    } catch (error) {
      if (error instanceof Error) {
        console.log(error.message);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl space-y-6">
      {/* Botón para volver atrás */}
      <Link
        href="/admin/categories"
        className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-gray-900 font-medium transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Volver a Categorías
      </Link>

      {/* Tarjeta del formulario alineada al estilo del panel */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 sm:p-8">
        <div className="border-b border-gray-100 pb-4 mb-6">
          <h1 className="text-xl font-bold text-gray-900">Crear Categoría</h1>
          <p className="text-sm text-gray-500 mt-1">
            Ingresa el nombre de la nueva categoría para organizar tus
            artículos.
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div>
            <label
              htmlFor="name"
              className="block text-sm font-semibold text-gray-700 mb-2"
            >
              Nombre de la categoría
            </label>

            <Input
              label="name category"
              name="name"
              control={control}
              placeholder="Ej: Programación, Gaming, Tecnología..."
              type="text"
              error={errors.name}
            />
          </div>

          <ImageUpload
            value={watch("icon")}
            onChange={(url) => setValue("icon", url)}
          />

          <InputColor
            label="category color"
            name="color"
            control={control}
            placeholder="Seleccione su color"
            type="color"
            error={errors.color}
          />

          <button
            type="submit"
            disabled={loading}
            className="px-5 py-2.5 text-sm font-medium text-white bg-black hover:bg-gray-800 disabled:opacity-50 rounded-lg transition-colors shadow-sm"
          >
            {loading ? "Guardando..." : "Guardar categoría"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreatedCategory;
