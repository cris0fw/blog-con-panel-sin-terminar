"use client";
import { Plus } from "lucide-react";
import Link from "next/link";
import { CardArticleFeatured } from "@/app/components/index";

interface AllPostProps {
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

const AllPost = ({ post }: { post: AllPostProps[] }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Cabecera con título y botón de crear */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
            Mis Artículos
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Administra tus publicaciones creadas.
          </p>
        </div>
        <Link
          href="/posts/createPost"
          className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-medium text-sm px-4 py-2.5 rounded-lg transition-all shadow-sm hover:shadow-md"
        >
          <Plus className="w-4 h-4" />
          <span>Create post</span>
        </Link>
      </div>

      {/* Grid de posts o mensaje si está vacío */}
      {post.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {post.map((myPost) => (
            <CardArticleFeatured post={myPost} key={myPost.id} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm">
          <p className="text-slate-500 dark:text-slate-400 mb-2">
            Aún no has creado ningún artículo.
          </p>
          <Link
            href="/posts/createPost"
            className="text-blue-600 hover:underline font-medium text-sm"
          >
            ¡Crea tu primer post ahora!
          </Link>
        </div>
      )}
    </div>
  );
};

export default AllPost;
