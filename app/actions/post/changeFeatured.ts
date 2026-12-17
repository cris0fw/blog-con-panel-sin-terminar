"use server";
import { requireAdmin } from "@/app/lib/auth-guard";
import { prisma } from "@/app/lib/prisma";
import { revalidatePath } from "next/cache";

interface FeaturedProps {
  postId: string;
  currentStatus: boolean;
}

export const ToggleFeaturedAction = async ({
  postId,
  currentStatus,
}: FeaturedProps) => {
  try {
    await requireAdmin();

    const updatedPost = await prisma.post.updateMany({
      where: {
        id: postId,
      },
      data: {
        isFeatured: currentStatus,
      },
    });

    revalidatePath("/");
    revalidatePath("/admin/posts");

    return { success: true, isFeatured: updatedPost };
  } catch (error) {
    if (error instanceof Error) {
      console.log(error.message);
    }
  }
};
