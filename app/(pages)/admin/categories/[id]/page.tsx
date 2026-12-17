import { prisma } from "@/app/lib/prisma";
import { requireAdmin } from "@/app/lib/auth-guard";
import { EditCategoryForm } from "@/app/components/index";
import { notFound } from "next/navigation";

interface props {
  params: Promise<{ id: string }>;
}

const EditCategoryPage = async ({ params }: props) => {
  await requireAdmin();

  const { id } = await params;

  const category = await prisma.category.findUnique({
    where: {
      id: id,
    },
  });

  if (!category) {
    notFound();
  }

  return <EditCategoryForm category={category} />;
};

export default EditCategoryPage;
