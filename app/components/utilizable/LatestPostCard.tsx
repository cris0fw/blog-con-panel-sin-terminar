"use client";
import Image from "next/image";
import Link from "next/link";

interface LatestPostCardProps {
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
  };
  user: {
    name: string;
  };
}

export const LatestPostCard = ({ post }: { post: LatestPostCardProps }) => {
  return (
    <article className="bg-white dark:bg-slate-900 rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md transition-shadow">
      <div className="relative h-40 w-full">
        <Image
          src={post.image}
          alt={post.title}
          fill
          className="object-cover"
        />
      </div>

      <div className="p-4">
        <span
          className={`inline-block text-[10px] font-semibold text-white px-2.5 py-0.5 rounded-full mb-2 `}
        >
          {post.category.name}
        </span>

        <h3 className="font-bold text-slate-900 dark:text-white text-sm leading-snug hover:text-blue-600 transition-colors line-clamp-2 mb-3">
          <Link href={`/blog/${post.title}`}>{post.title}</Link>
        </h3>

        <div className="flex items-center gap-2 text-[11px] text-slate-500 border-t border-slate-100 dark:border-slate-800 pt-2.5">
          <span>{post.user.name}</span>
          <span>•</span>
          <span>{new Date(post.createdAt).toLocaleDateString()}</span>
          <span>•</span>
        </div>
      </div>
    </article>
  );
};
