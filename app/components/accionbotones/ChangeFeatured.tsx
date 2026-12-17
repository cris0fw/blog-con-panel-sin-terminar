"use client";

import { ToggleFeaturedAction } from "@/app/actions/post/changeFeatured";
import { Loader2, Star } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState, useTransition, useEffect } from "react";

interface ChangeFeaturedProps {
  postId: string;
  currentStatus?: boolean;
}

export const ChangeFeatured = ({
  postId,
  currentStatus = false,
}: ChangeFeaturedProps) => {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [isChecked, setIsChecked] = useState<boolean>(currentStatus);

  // 💡 Sincroniza el estado si las props del servidor cambian tras un router.refresh()
  useEffect(() => {
    setIsChecked(currentStatus);
  }, [currentStatus]);

  const handleToggle = async () => {
    const nextState = !isChecked;
    setIsChecked(nextState); // Cambio optimista inmediato

    startTransition(async () => {
      try {
        await ToggleFeaturedAction({
          postId,
          currentStatus: nextState,
        });

        router.refresh();
      } catch (error) {
        setIsChecked(!nextState); // Revertimos si hay error de red
        if (error instanceof Error) {
          console.log(error.message);
        }
      }
    });
  };

  return (
    <div className="flex items-center gap-2">
      <label
        htmlFor={`featured-${postId}`}
        className={`relative inline-flex items-center justify-between px-3 py-1.5 rounded-full border text-xs font-semibold cursor-pointer transition-all select-none ${
          isChecked
            ? "bg-amber-500/10 border-amber-500/40 text-amber-600 dark:text-amber-400 hover:bg-amber-500/20"
            : "bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700"
        } ${isPending ? "opacity-70 cursor-wait" : ""}`}
      >
        {/* Checkbox oculto nativo con estado booleano garantizado */}
        <input
          id={`featured-${postId}`}
          type="checkbox"
          checked={isChecked}
          onChange={handleToggle}
          disabled={isPending}
          className="sr-only"
        />

        <div className="flex items-center gap-1.5">
          {isPending ? (
            <Loader2 className="w-3.5 h-3.5 animate-spin text-amber-500" />
          ) : (
            <Star
              className={`w-3.5 h-3.5 transition-transform ${
                isChecked
                  ? "fill-amber-500 text-amber-500 scale-110"
                  : "text-slate-400 dark:text-slate-500"
              }`}
            />
          )}

          <span>{isChecked ? "Destacado" : "Destacar"}</span>
        </div>
      </label>
    </div>
  );
};
