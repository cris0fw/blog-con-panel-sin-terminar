import Link from "next/link";
import { Flame, ArrowRight } from "lucide-react";
import { CardArticleFeatured } from "@/app/components/index";

interface FeaturedPostProps {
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

export const FeaturedPost = async ({
  postFeatured,
}: {
  postFeatured: FeaturedPostProps[];
}) => {
  return (
    <section>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-slate-800  flex items-center gap-2">
          <Flame className="w-5 h-5 text-orange-500 fill-orange-500" />
          Artículos destacados
        </h2>
        <Link
          href="/blog"
          className="text-sm font-medium text-blue-600 hover:text-blue-700 flex items-center gap-1"
        >
          Ver todos <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      {postFeatured.length === 0 ? (
        <div className="flex justify-center items-center">
          <h2>No hay posts destacados</h2>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {postFeatured.map((post: FeaturedPostProps) => (
            <CardArticleFeatured key={post.id} post={post} />
          ))}
        </div>
      )}
    </section>
  );
};
