"use client";
import { useRouter } from "next/navigation";
import { Button } from "@/app/components";
import { useState } from "react";
import { authClient } from "@/app/lib/auth-client";

export const SignOut = () => {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const handleSignOut = async () => {
    try {
      await authClient.signOut({
        fetchOptions: {
          onRequest: () => {
            setLoading(true);
          },
          onResponse: () => {
            setLoading(false);
          },
          onError: (err) => {
            console.log(err.error.message);
          },
          onSuccess: () => {
            router.push("/auth/login");
          },
        },
      });
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <Button
      onClick={handleSignOut}
      className="w-[150px] rounded-xl mt-5 mb-6 bg-indigo-600 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-600/20 transition hover:bg-indigo-500 active:scale-[0.98]"
      disabled={loading}
    >
      {loading ? "cerrando session..." : "Cerrar Session"}
    </Button>
  );
};
