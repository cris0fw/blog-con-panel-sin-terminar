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
  error?: FieldError;
  placeholder?: string;
  className?: string;
  labelClassname?: string;
}

export const TextArea = <T extends FieldValues>({
  name,
  control,
  label,
  error,
  placeholder,
  className,
  labelClassname,
}: Props<T>) => {
  return (
    <div className="space-y-2">
      <label htmlFor={name} className={labelClassname}>
        {label}
      </label>

      <Controller
        name={name}
        control={control}
        render={({ field }) => (
          <textarea
            id={name}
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
