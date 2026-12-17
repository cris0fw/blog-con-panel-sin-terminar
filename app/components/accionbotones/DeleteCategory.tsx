"use client";
import { deleteCategory } from "@/app/actions/categories/deleteCategory";
import { Button } from "@/app/components/index";
import { useRouter } from "next/navigation";
import { useState } from "react";

export const DeleteCategory = ({ categoryId }: { categoryId: string }) => {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleDelete = async () => {
    setLoading(true);
    try {
      const confirmDelete = confirm(
        "Estas seguro que queres eliminar la categoria?",
      );
      if (!confirmDelete) return;

      await deleteCategory({ categoryId });
      router.refresh();
    } catch (error) {
      if (error instanceof Error) {
        console.log(error.message);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <Button
      onClick={handleDelete}
      className="text-sm font-medium text-red-600 hover:text-red-800"
    >
      {loading ? "Eliminando..." : "Eliminar"}
    </Button>
  );
};
