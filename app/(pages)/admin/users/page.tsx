import { prisma } from "@/app/lib/prisma";
import {
  DeleteUser,
  DeleteUserPlaceholder,
  SelectChangeRole,
} from "@/app/components/index";

const Users = async () => {
  const users = await prisma.user.findMany({
    orderBy: {
      name: "asc",
    },
  });
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left">
        <thead>
          <tr className="border-b border-gray-200 bg-gray-50">
            <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-gray-500">
              ID
            </th>
            <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-gray-500">
              Name
            </th>
            <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-gray-500">
              Email
            </th>
            <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-gray-500">
              Role
            </th>
            <th className="px-6 py-4 text-right text-xs font-semibold uppercase tracking-wider text-gray-500">
              Actions
            </th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr
              key={user.id}
              className="border-b border-gray-100 last:border-0 hover:bg-gray-50"
            >
              {/* ID */}
              <td className="px-6 py-4 text-sm font-medium text-gray-500">
                #{user.id}
              </td>
              {/* Name */}
              <td className="px-6 py-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-900 text-sm font-semibold text-white">
                    {user.name.charAt(0)}
                  </div>
                  <span className="text-sm font-medium text-gray-900">
                    {user.name}
                  </span>
                </div>
              </td>
              {/* Email */}
              <td className="px-6 py-4 text-sm text-gray-600">{user.email}</td>
              {/* Role */}
              <td className="px-6 py-4">
                <span
                  className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${user.role === "ADMIN" ? "bg-purple-50 text-purple-700" : "bg-gray-100 text-gray-600"}`}
                >
                  {user.role}
                </span>
              </td>
              {/* Actions */}
              <td className="px-6 py-4">
                <div className="flex justify-end gap-2">
                  <SelectChangeRole userId={user.id} currentRole={user.role} />

                  {user.role === "ADMIN" ? (
                    <DeleteUserPlaceholder />
                  ) : (
                    <DeleteUser userId={user.id} />
                  )}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Users;
