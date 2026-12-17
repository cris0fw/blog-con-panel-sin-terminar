"use client";
import { UseFormRegisterReturn, FieldError } from "react-hook-form";

interface SelectProps {
  id: string;
  name: string;
}

interface SelectCategoriesProps {
  categories: SelectProps[];
  registration?: UseFormRegisterReturn;
  error?: FieldError;
}

export const Select = ({
  categories,
  registration,
  error,
}: SelectCategoriesProps) => {
  return (
    <div className="w-full relative">
      <select
        {...registration}
        defaultValue=""
        className="w-full px-3.5 py-2.5 bg-white border border-gray-300 text-gray-900 text-sm rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none appearance-none cursor-pointer"
      >
        <option value="" disabled hidden>
          Selecciona una categoría...
        </option>
        {categories.map((cat) => (
          <option
            key={cat.id}
            value={cat.id}
            className="bg-slate-900 text-white"
          >
            {cat.name}
          </option>
        ))}
      </select>
      {error && <p className="mt-1 text-xs text-red-500">{error.message}</p>}
    </div>
  );
};
