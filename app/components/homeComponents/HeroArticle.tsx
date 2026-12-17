"use client";
import Image from "next/image";
import Link from "next/link";
import { Calendar, Clock, ArrowRight } from "lucide-react";

interface HeroArticleProps {
  article?: {
    slug: string;
    title: string;
    description: string;
    category: string;
    author: {
      name: string;
      image: string;
    };
    date: string;
    readTime: string;
    backgroundImage: string;
  };
}

export const HeroArticle = ({ article }: HeroArticleProps) => {
  const data = article || {
    slug: "como-mejorar-tu-productividad-como-desarrollador",
    title: "Cómo mejorar tu productividad como desarrollador",
    description:
      "Descubre herramientas, hábitos y técnicas que te ayudarán a ser más eficiente y enfocarte en lo que realmente importa.",
    category: "Programación",
    author: {
      name: "Cristian Ludueña",
      image: "/avatar.jpg",
    },
    date: "12 de Septiembre, 2025",
    readTime: "8 min de lectura",
    backgroundImage: "/hero-bg.jpg",
  };

  return (
    <section className="relative w-full h-[520px] md:h-[600px] overflow-hidden bg-slate-950 text-white">
      <Image
        src={data.backgroundImage}
        alt={data.title}
        fill
        priority
        className="object-cover object-center"
      />

      <div className="absolute inset-0 bg-black/40" />
      <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/80 to-transparent w-full md:w-3/4 lg:w-2/3" />

      <div className="relative max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex flex-col justify-center">
        <div className="max-w-2xl space-y-5">
          <div>
            <span className="inline-block bg-blue-600 text-white text-xs sm:text-sm font-semibold px-3.5 py-1 rounded-full shadow-sm">
              {data.category}
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight text-white">
            {data.title}
          </h1>

          <p className="text-slate-300 text-base sm:text-lg line-clamp-2 sm:line-clamp-3 leading-relaxed">
            {data.description}
          </p>

          <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-slate-300 pt-1">
            <div className="flex items-center gap-2">
              <Image
                src={data.author.image}
                alt={data.author.name}
                width={32}
                height={32}
                className="rounded-full object-cover border border-slate-700"
              />
              <span className="font-medium text-white">
                Por {data.author.name}
              </span>
            </div>

            <span className="text-slate-600 hidden sm:inline">•</span>

            <div className="flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-slate-400" />
              <span>{data.date}</span>
            </div>

            <span className="text-slate-600 hidden sm:inline">•</span>

            <div className="flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-slate-400" />
              <span>{data.readTime}</span>
            </div>
          </div>

          <div className="pt-2">
            <Link
              href={`/blog/${data.slug}`}
              className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-medium px-6 py-3 rounded-full transition-all duration-200 shadow-lg shadow-blue-600/30 hover:gap-3"
            >
              Leer artículo
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>

      <div className="absolute bottom-6 right-6 sm:right-12 flex items-center gap-2 z-10">
        <button
          aria-label="Diapositiva 1"
          className="w-2.5 h-2.5 rounded-full bg-white transition-all"
        />
        <button
          aria-label="Diapositiva 2"
          className="w-2.5 h-2.5 rounded-full bg-blue-500 w-6 transition-all"
        />
        <button
          aria-label="Diapositiva 3"
          className="w-2.5 h-2.5 rounded-full bg-white/50 hover:bg-white transition-all"
        />
      </div>
    </section>
  );
};
