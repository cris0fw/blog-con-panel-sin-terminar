import Link from "next/link";
import { Plus } from "lucide-react";
import { prisma } from "@/app/lib/prisma";
import { DeleteCategory } from "@/app/components/index";

const Categories = async () => {
  const categories = await prisma.category.findMany({
    orderBy: {
      name: "asc",
    },
  });

  return (
    <div className="overflow-x-auto">
      <Link
        href="/admin/categories/create" // Cambia esta ruta por la de tu formulario
        className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-medium text-sm px-4 py-2.5 rounded-lg transition-all shadow-sm hover:shadow-md"
      >
        <Plus className="w-4 h-4" />
        <span>Create category</span>
      </Link>

      <table className="w-full text-left mt-10">
        <thead>
          <tr className="border-b border-gray-200 bg-gray-50">
            <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-gray-500">
              ID
            </th>
            <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-gray-500">
              Name
            </th>
            <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-gray-500">
              Created
            </th>
            <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-gray-500">
              Delete
            </th>
            <th className="px-6 py-4 text-right text-xs font-semibold uppercase tracking-wider text-gray-500">
              Update
            </th>
          </tr>
        </thead>
        <tbody>
          {categories.map((category) => (
            <tr
              key={category.id}
              className="border-b border-gray-100 last:border-0 hover:bg-gray-50"
            >
              {/* ID */}
              <td className="px-6 py-4 text-sm font-medium text-gray-500">
                #{category.id}
              </td>

              <td className="px-6 py-4 text-sm font-medium text-gray-900">
                {category.name}
              </td>

              {/* FECHA */}
              <td className="px-6 py-4 text-sm font-medium text-gray-900">
                {new Date(category.createdAt).toLocaleDateString("es-ES")}
              </td>

              {/* ACCIONES */}
              <td className="px-6 py-4 text-right">
                <DeleteCategory categoryId={category.id} />
              </td>

              <td className="px-6 py-4 text-right">
                <Link
                  href={`/admin/categories/${category.id}`}
                  className="text-sm font-medium text-blue-600 hover:text-blue-800 transition-colors mr-3"
                >
                  Editar
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Categories;
