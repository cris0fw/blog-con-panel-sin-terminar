"use client";
import { Button } from "@/app/components/index";
import { useState } from "react";
import { DeleteUserFunction } from "@/app/actions/deleteUser";
import { useRouter } from "next/navigation";

interface DeleteButtonProps {
  userId: string;
}

export const DeleteUser = ({ userId }: DeleteButtonProps) => {
  const [isPending, setIsPending] = useState(false);
  const router = useRouter();

  const handleDeleteUser = async () => {
    setIsPending(true);
    try {
      const result = await DeleteUserFunction({
        userId,
      });

      if (result?.error) {
        console.log(result.error);
        router.refresh();
        return;
      }

      console.log("Usuario eliminado");
    } catch (error) {
      if (error instanceof Error) {
        console.log(error);
      }
    } finally {
      setIsPending(false);
    }
  };

  return (
    <Button
      type="button"
      onClick={handleDeleteUser}
      className="rounded-lg border border-red-200 px-3 py-1.5 text-sm font-medium text-red-600 transition hover:bg-red-50"
    >
      {isPending ? "Cargando" : "Delete"}
    </Button>
  );
};

export const DeleteUserPlaceholder = () => {
  return (
    <Button
      type="button"
      disabled
      className="rounded-lg border border-red-200 px-3 py-1.5 text-sm font-medium text-red-600 transition hover:bg-red-50"
    >
      Delete
    </Button>
  );
};
