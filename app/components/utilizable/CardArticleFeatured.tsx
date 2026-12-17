"use client";
import { Calendar } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

interface ArticleFeaturedProps {
  id: string;
  title: string;
  image: string;
  content: string;
  createdAt: Date;
  updatedAt: Date;
  userId: string;
  categoryId: string;
  category: {
    name: string;
    categoryColor: string | null;
  };
  user: {
    name: string;
  };
}

export const CardArticleFeatured = ({
  post,
}: {
  post: ArticleFeaturedProps;
}) => {
  return (
    <article className="bg-white dark:bg-slate-900 rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md transition-shadow flex flex-col">
      <div className="relative h-44 w-full">
        <Image
          src={post.image}
          alt={post.title}
          fill
          className="object-cover"
        />
      </div>

      <div className="p-4 flex flex-col flex-1">
        <span
          className="self-start text-[11px] font-semibold text-white px-2.5 py-0.5 rounded-full mb-2"
          style={{ backgroundColor: post.category.categoryColor ?? "#3b82f6" }} // 👈 Usa un color por defecto si viene null
        >
          {post.category.name}
        </span>

        <h3 className="font-bold text-slate-900 dark:text-white text-base leading-snug hover:text-blue-600 transition-colors line-clamp-2 mb-2">
          <Link href={`/blog/${post.title}`}>{post.title}</Link>
        </h3>

        <div className="flex items-center justify-between text-[11px] text-slate-500 border-t border-slate-100 dark:border-slate-800 pt-3 mt-auto">
          <div className="flex items-center gap-1.5">
            {/* <Image
              src={post.authorImage}
              alt={post.author}
              width={20}
              height={20}
              className="rounded-full"
            /> */}
            <span className="truncate">{post.user.name}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="flex items-center gap-1">
              <Calendar className="w-3 h-3" />
              {new Date(post.createdAt).toLocaleDateString()}
            </span>
            {/* <span className="flex items-center gap-1">
              <Clock className="w-3 h-3" />
              {post.readTime}
            </span> */}
          </div>
        </div>
      </div>
    </article>
  );
};
