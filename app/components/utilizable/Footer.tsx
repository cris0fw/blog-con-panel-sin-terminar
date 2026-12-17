import Link from "next/link";
import { Code2 } from "lucide-react";
import { SiGithub, SiX, SiInstagram, SiYoutube } from "react-icons/si";

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-slate-950 text-slate-400 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Parte Superior: Brand, Nav y Social */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-slate-800/60">
          {/* Logo y Slogan */}
          <div className="flex flex-col items-center md:items-start gap-1">
            <Link
              href="/"
              className="flex items-center gap-2 text-white font-bold text-xl tracking-tight"
            >
              <Code2 className="w-6 h-6 text-blue-500" />
              <span>DevBlog</span>
            </Link>
            <p className="text-xs text-slate-400">
              Ideas, código y tecnología en un solo lugar.
            </p>
          </div>

          {/* Navegación */}
          <nav className="flex flex-wrap items-center justify-center gap-6 text-sm font-medium text-slate-300">
            <Link href="/" className="hover:text-white transition-colors">
              Inicio
            </Link>
            <Link
              href="/categorias"
              className="hover:text-white transition-colors"
            >
              Categorías
            </Link>
            <Link
              href="/sobre-nosotros"
              className="hover:text-white transition-colors"
            >
              Sobre nosotros
            </Link>
            <Link
              href="/contacto"
              className="hover:text-white transition-colors"
            >
              Contacto
            </Link>
          </nav>

          {/* Iconos de Redes Sociales */}
          <div className="flex items-center gap-4 text-slate-300">
            <a
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="hover:text-white transition-colors"
            >
              <SiGithub className="w-4 h-4" />
            </a>
            <a
              href="https://x.com"
              target="_blank"
              rel="noreferrer"
              aria-label="X (Twitter)"
              className="hover:text-white transition-colors"
            >
              <SiX className="w-4 h-4" />
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="hover:text-white transition-colors"
            >
              <SiInstagram className="w-4 h-4" />
            </a>
            <a
              href="https://youtube.com"
              target="_blank"
              rel="noreferrer"
              aria-label="YouTube"
              className="hover:text-white transition-colors"
            >
              <SiYoutube className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Parte Inferior: Copyright */}
        <div className="pt-6 text-center text-xs text-slate-500">
          <p>© {currentYear} DevBlog. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
};
