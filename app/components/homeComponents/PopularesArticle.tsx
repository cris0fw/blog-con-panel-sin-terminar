import Image from "next/image";
const popular = [
  {
    id: 1,
    title: "¿Qué es React y por qué es tan popular?",
    views: "12.4k",
    image: "/react.jpg",
  },
  {
    id: 2,
    title: "Los mejores juegos para PC en 2025",
    views: "9.8k",
    image: "/gaming.jpg",
  },
  {
    id: 3,
    title: "Cómo mejorar tu productividad como desarrollador",
    views: "7.6k",
    image: "/hero-bg.jpg",
  },
  {
    id: 4,
    title: "Herramientas esenciales para programadores",
    views: "5.1k",
    image: "/tools.jpg",
  },
  {
    id: 5,
    title: "Guía completa de Next.js 15",
    views: "4.3k",
    image: "/code.jpg",
  },
];
import Link from "next/link";

export const PopularesArticle = () => {
  return (
    <div className="bg-slate-50 dark:bg-slate-900/50 p-5 mt-10 rounded-2xl border border-slate-100 dark:border-slate-800">
      <h3 className="font-bold text-slate-900 dark:text-white text-base mb-4">
        Artículos populares
      </h3>
      <div className="space-y-4">
        {popular.map((item, index) => (
          <div key={item.id} className="flex items-center gap-3">
            <span className="font-extrabold text-slate-400 text-base w-4 text-center">
              {index + 1}
            </span>
            <div className="relative w-14 h-12 rounded-lg overflow-hidden flex-shrink-0">
              <Image
                src={item.image}
                alt={item.title}
                fill
                className="object-cover"
              />
            </div>
            <div className="flex-1 min-w-0">
              <Link
                href="#"
                className="font-medium text-xs text-slate-800 dark:text-slate-200 hover:text-blue-600 line-clamp-2 leading-snug"
              >
                {item.title}
              </Link>
              <span className="text-[10px] text-slate-400 mt-0.5 block">
                {item.views} vistas
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
