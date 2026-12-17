"use server";

import { prisma } from "@/app/lib/prisma";
import { revalidatePath } from "next/cache";
import { requireAuth } from "@/app/lib/auth-guard";

interface Posts {
  title: string;
  content: string;
  category: string;
  image: string;
}

export const CreatePostAction = async ({
  title,
  content,
  category,
  image,
}: Posts) => {
  try {
    const session = await requireAuth();

    // Obtengo el id del usuario
    const userId = session.user.id;
    const cleanTitle = title.trim();
    const cleanContent = content.trim();

    if (!cleanTitle || !cleanContent || !category) {
      return { error: "El titulo, contenido y categoria son obligatorios" };
    }

    const newPost = await prisma.post.create({
      data: {
        title: cleanTitle,
        content: cleanContent,
        categoryId: category,
        image,
        userId,
      },
    });

    revalidatePath("/posts/misPost");

    return { success: true, data: newPost };
  } catch (error) {
    if (error instanceof Error) {
      console.log(error);
    }
  }
};
