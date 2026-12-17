import { FormRegister, ReturnButton } from "@/app/components/index";

const Register = () => {
  return (
    <>
      {/* Header */}
      <div className="text-center mb-8">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-600 shadow-lg shadow-indigo-600/30">
          <span className="text-xl font-bold text-white">N</span>
        </div>

        <ReturnButton href="/" label="Home" />

        <h1 className="text-3xl font-bold tracking-tight text-white">
          Crear una cuenta
        </h1>

        <p className="mt-2 text-sm text-slate-400">
          Completá tus datos para comenzar
        </p>
      </div>

      {/* Card */}
      <FormRegister />
    </>
  );
};

export default Register;
