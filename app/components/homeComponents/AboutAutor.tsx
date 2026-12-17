import Image from "next/image";
import { SiGithub, SiX, SiYoutube } from "react-icons/si";

export const AboutAutor = () => {
  return (
    <div className="bg-slate-50 dark:bg-slate-900/50 mt-10 p-5 rounded-2xl border border-slate-100 dark:border-slate-800 text-center">
      <h3 className="font-bold text-xs uppercase tracking-wider text-left mb-4 text-slate-400">
        Sobre el autor
      </h3>
      <Image
        src="/avatar.jpg"
        alt="Cristian Ludueña"
        width={64}
        height={64}
        className="rounded-full mx-auto mb-3 border-2 border-white shadow"
      />
      <h4 className="font-bold text-slate-900 dark:text-white text-sm">
        Cristian Ludueña
      </h4>
      <p className="text-xs text-slate-500 mb-3">Desarrollador Web</p>
      <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed mb-4">
        Apasionado por la tecnología, el desarrollo web y los videojuegos. En
        este blog comparto lo que aprendo y lo que me motiva cada día.
      </p>
      <div className="flex justify-center gap-4 text-slate-600 dark:text-slate-400">
        <a
          href="https://github.com"
          target="_blank"
          rel="noreferrer"
          className="hover:text-blue-600 transition-colors"
        >
          <SiGithub className="w-4 h-4" />
        </a>
        <a
          href="https://x.com"
          target="_blank"
          rel="noreferrer"
          className="hover:text-blue-600 transition-colors"
        >
          <SiX className="w-4 h-4" />
        </a>

        <a
          href="https://youtube.com"
          target="_blank"
          rel="noreferrer"
          className="hover:text-blue-600 transition-colors"
        >
          <SiYoutube className="w-4 h-4" />
        </a>
      </div>
    </div>
  );
};
