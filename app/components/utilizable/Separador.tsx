export const Separador = () => {
  return (
    <div className="relative py-2">
      <div className="absolute inset-0 flex items-center">
        <div className="w-full border-t border-slate-800" />{" "}
      </div>
      <div className="relative flex justify-center">
        <span className="bg-slate-900 px-3 text-xs text-slate-500">
          O continuar con{" "}
        </span>{" "}
      </div>{" "}
    </div>
  );
};
