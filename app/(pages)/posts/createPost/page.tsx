import { prisma } from "@/app/lib/prisma";
import { FormCreatePost } from "@/app/components/index";

const CreatePost = async () => {
  const categories = await prisma.category.findMany({
    orderBy: {
      name: "asc",
    },
  });

  return (
    <main className="min-h-[calc(100vh-80px)] bg-gray-50/50 py-10 px-4 sm:px-6">
      <div className="max-w-3xl mx-auto space-y-6">
        {/* Encabezado limpio */}
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Crear Nuevo Post</h1>
          <p className="text-sm text-gray-500 mt-1">
            Escribe y publica un nuevo artículo en tu blog.
          </p>
        </div>

        <FormCreatePost categories={categories} />
      </div>
    </main>
  );
};

export default CreatePost;
