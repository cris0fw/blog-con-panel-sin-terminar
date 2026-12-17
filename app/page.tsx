import {
  Navbar,
  HeroArticle,
  FeaturedPost,
  Footer,
  Categories,
  PopularesArticle,
  NewsLetter,
  AboutAutor,
} from "@/app/components/index";
import { prisma } from "./lib/prisma";
import { LatestPost } from "@/app/components/index";

export default async function Home() {
  const featured = await prisma.post.findMany({
    where: {
      isFeatured: true,
    },
    include: {
      user: {
        select: {
          name: true,
        },
      },
      category: {
        select: {
          name: true,
          categoryColor: true,
        },
      },
    },
  });

  const lastPosts = await prisma.post.findMany({
    take: 6,
    orderBy: {
      createdAt: "desc",
    },
    include: {
      user: { select: { name: true } },
      category: { select: { name: true, categoryColor: true } },
    },
  });

  return (
    <>
      <Navbar />
      <HeroArticle />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <main className="lg:col-span-8 space-y-12">
            <FeaturedPost postFeatured={featured} />
            <LatestPost lastPosts={lastPosts} />
          </main>

          <aside className="lg:col-span-4 space-y-8">
            <Categories />
            <PopularesArticle />
            <NewsLetter />
            <AboutAutor />
          </aside>
        </div>
      </div>

      <Footer />
    </>
  );
}
