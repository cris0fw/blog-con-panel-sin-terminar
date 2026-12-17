import Link from "next/link";
import { LassoSelect, ArrowRight } from "lucide-react";
import { LatestPostCard } from "@/app/components/utilizable/LatestPostCard";

interface LatestPostProps {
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

export const LatestPost = async ({
  lastPosts,
}: {
  lastPosts: LatestPostProps[];
}) => {
  return (
    <section>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
          <LassoSelect className="w-5 h-5 text-blue-500 fill-blue-500" />
          Ultimos articulos
        </h2>
        <Link
          href="/blog"
          className="text-sm font-medium text-blue-600 hover:text-blue-700 flex items-center gap-1"
        >
          Ver todos <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      {lastPosts.length === 0 ? (
        <div className="flex justify-center items-center py-10 bg-white rounded-xl border border-slate-200">
          <h2 className="text-slate-500 text-sm">No hay posts destacados</h2>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {lastPosts.map((post) => (
            <LatestPostCard key={post.id} post={post} />
          ))}
        </div>
      )}
    </section>
  );
};
