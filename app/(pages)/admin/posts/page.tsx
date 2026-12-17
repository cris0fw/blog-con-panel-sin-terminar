import { prisma } from "@/app/lib/prisma";
import { DeleteCategory, ChangeFeatured } from "@/app/components/index";

const EverythingPost = async () => {
  const posts = await prisma.post.findMany({
    include: {
      user: {
        select: {
          name: true,
        },
      },
      category: {
        select: {
          name: true,
        },
      },
    },
  });

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left mt-10">
        <thead>
          <tr className="border-b border-gray-200 bg-gray-50">
            <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-gray-500">
              ID
            </th>
            <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-gray-500">
              title
            </th>
            <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-gray-500">
              category
            </th>
            <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-gray-500">
              author
            </th>
            <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-gray-500">
              Delete
            </th>
            <th className="px-6 py-4 text-right text-xs font-semibold uppercase tracking-wider text-gray-500">
              change featured
            </th>
          </tr>
        </thead>
        <tbody>
          {posts.map((post) => (
            <tr
              key={post.id}
              className="border-b border-gray-100 last:border-0 hover:bg-gray-50"
            >
              {/* ID */}
              <td className="px-6 py-4 text-sm font-medium text-gray-500">
                #{post.id}
              </td>

              <td className="px-6 py-4 text-sm font-medium text-gray-900">
                {post.title}
              </td>

              {/* Categoria */}
              <td className="px-6 py-4 text-sm font-medium text-gray-900">
                {post.category.name}
              </td>

              <td className="px-6 py-4 text-sm font-medium text-gray-900">
                {post.user.name}
              </td>

              {/* ACCIONES */}
              {/* <td className="px-6 py-4 text-right">
                <DeleteCategory categoryId={category.id} />
              </td> */}

              <td className="px-6 py-4 text-right">
                <ChangeFeatured
                  postId={post.id}
                  currentStatus={post.isFeatured}
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default EverythingPost;
