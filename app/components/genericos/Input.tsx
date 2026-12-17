"use client";
import {
  Controller,
  Control,
  FieldError,
  FieldPath,
  FieldValues,
} from "react-hook-form";

interface Props<T extends FieldValues> {
  name: FieldPath<T>;
  control: Control<T>;
  label: string;
  type?: string;
  error?: FieldError;
  placeholder?: string;
  className?: string;
  labelClassName?: string;
}

export const Input = <T extends FieldValues>({
  name,
  control,
  label,
  type,
  error,
  placeholder,
  className,
  labelClassName,
}: Props<T>) => {
  return (
    <div className="space-y-2">
      <label htmlFor={name} className={labelClassName}>
        {label}
      </label>

      <Controller
        name={name}
        control={control}
        render={({ field }) => (
          <input
            id={name}
            type={type}
            {...field}
            className={`${className} ${error ? "is-invalid" : ""}`}
            placeholder={placeholder}
          />
        )}
      />

      {error && <p className="error">{error.message}</p>}
    </div>
  );
};
