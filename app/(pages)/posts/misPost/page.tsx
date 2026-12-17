import { prisma } from "@/app/lib/prisma";
import { requireAuth } from "@/app/lib/auth-guard";
import AllPost from "./(components)/AllPost";

const MisPost = async () => {
  const session = await requireAuth();
  const userId = session.session.userId;
  const posts = await prisma.post.findMany({
    where: {
      userId: userId,
    },
    include: {
      category: {
        select: {
          name: true,
        },
      },
      user: {
        select: {
          name: true,
        },
      },
    },
  });

  return <AllPost post={posts} />;
};

export default MisPost;
