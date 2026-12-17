"use client";

import {
  Controller,
  Control,
  FieldError,
  FieldPath,
  FieldValues,
} from "react-hook-form";

interface InputProps<T extends FieldValues> {
  name: FieldPath<T>;
  control: Control<T>;
  label: string;
  type?: string;
  error?: FieldError;
  placeholder?: string;
  className?: string;
  labelClassName?: string;
}

export const InputColor = <T extends FieldValues>({
  name,
  control,
  label,
  type = "text",
  error,
  placeholder,
  className = "",
  labelClassName = "",
}: InputProps<T>) => {
  return (
    <div className="flex flex-col gap-1.5 w-full">
      <label
        htmlFor={name}
        className={`text-sm font-semibold text-slate-700 dark:text-slate-300 ${labelClassName}`}
      >
        {label}
      </label>

      <Controller
        name={name}
        control={control}
        render={({ field }) => {
          // Render especializado si el tipo es "color"
          if (type === "color") {
            return (
              <div className="flex items-center gap-3">
                <input
                  id={name}
                  type="color"
                  {...field}
                  value={field.value || "#000000"}
                  className={`w-12 h-10 rounded-lg border cursor-pointer p-0.5 bg-transparent transition-all ${
                    error
                      ? "border-red-500"
                      : "border-slate-300 dark:border-slate-700 hover:border-slate-400"
                  } ${className}`}
                />
                <span className="text-sm font-mono text-slate-600 dark:text-slate-400 uppercase font-semibold">
                  {field.value || "#000000"}
                </span>
              </div>
            );
          }

          // Render para el resto de tipos (text, password, email, etc.)
          return (
            <input
              id={name}
              type={type}
              {...field}
              value={field.value || ""}
              placeholder={placeholder}
              className={`w-full px-3.5 py-2 text-sm rounded-lg border transition-all outline-none bg-white dark:bg-slate-900 text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 ${
                error
                  ? "border-red-500 focus:ring-2 focus:ring-red-500/20"
                  : "border-slate-300 dark:border-slate-700 focus:border-blue-600 dark:focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
              } ${className}`}
            />
          );
        }}
      />

      {error && (
        <p className="text-xs font-medium text-red-500 mt-0.5">
          {error.message}
        </p>
      )}
    </div>
  );
};
