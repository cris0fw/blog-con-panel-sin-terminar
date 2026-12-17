"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { ChangeToAdmin } from "@/app/actions/changeToAdmin";

interface ChangeUserRoleProps {
  userId: string;
  currentRole: "USER" | "ADMIN";
}

export const SelectChangeRole = ({
  userId,
  currentRole,
}: ChangeUserRoleProps) => {
  const [pending, setPending] = useState(false);
  const [role, setRole] = useState(currentRole);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  const changeToRole = async (newRole: "USER" | "ADMIN") => {
    if (newRole === role) return;

    const previousRole = role;

    setRole(newRole);
    setPending(true);
    setError(null);

    try {
      const result = await ChangeToAdmin({
        userId,
        role: newRole,
      });

      if (result.error) {
        setRole(previousRole);
        setError(result.error);
        return;
      }

      router.refresh();
    } catch (error) {
      setRole(previousRole);
      setError(error instanceof Error ? error.message : "Error interno");
    } finally {
      setPending(false);
    }
  };

  return (
    <div className="flex flex-col gap-1">
      <select
        value={role}
        disabled={pending}
        onChange={(event) =>
          changeToRole(event.target.value as "USER" | "ADMIN")
        }
        className="rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-sm font-medium text-gray-700 outline-none transition focus:border-gray-400 disabled:cursor-not-allowed disabled:opacity-50"
      >
        <option value="USER">USER</option>
        <option value="ADMIN">ADMIN</option>
      </select>

      {pending && <span className="text-xs text-gray-500">Guardando...</span>}

      {error && <span className="text-xs text-red-600">{error}</span>}
    </div>
  );
};
