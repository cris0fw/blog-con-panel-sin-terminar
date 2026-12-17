import { Mail } from "lucide-react";

export const NewsLetter = () => {
  return (
    <div className="bg-slate-950 text-white mt-5 p-6 rounded-2xl shadow-xl relative overflow-hidden">
      <div className="flex items-center gap-2 text-blue-400 font-bold text-sm mb-2">
        <Mail className="w-4 h-4" />
        <span>Suscríbete a nuestro newsletter</span>
      </div>
      <p className="text-xs text-slate-400 mb-4 leading-relaxed">
        Recibí los últimos artículos, novedades y recursos directamente en tu
        correo.
      </p>
      <form className="space-y-2">
        <input
          type="email"
          placeholder="Tu correo electrónico"
          className="w-full px-3.5 py-2.5 rounded-lg bg-slate-900 border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
        />
        <button
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium text-xs py-2.5 rounded-lg transition-colors"
        >
          Suscribirme
        </button>
      </form>
    </div>
  );
};
