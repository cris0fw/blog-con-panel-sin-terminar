"use client";
import { useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { FiChevronDown, FiUser, FiSettings, FiLogOut } from "react-icons/fi";
import { useSession } from "@/app/lib/auth-client";
import Image from "next/image";

const pageNames: Record<string, string> = {
  "/admin": "Dashboard",
  "/admin/users": "Users",
  "/admin/categories": "Categories",
  "/admin/posts": "Posts",
  "/admin/orders": "Orders",
  "/admin/settings": "Settings",
};

export function Header() {
  const pathname = usePathname();
  const [openMenu, setOpenMenu] = useState(false);
  const router = useRouter();
  const { data: session, isPending } = useSession();

  const currentPage = pageNames[pathname] ?? "Dashboard";

  return (
    <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-gray-200 bg-white px-8">
      {/* Left */}
      <div>
        <p className="text-xs font-medium text-gray-400">Admin</p>

        <h2 className="text-xl font-semibold text-gray-900">{currentPage}</h2>
      </div>

      {/* Right */}
      <div className="flex items-center gap-4">
        {/* Separator */}
        <div className="h-8 w-px bg-gray-200" />

        {/* User */}
        <div className="relative">
          <button
            type="button"
            onClick={() => setOpenMenu(!openMenu)}
            className="flex items-center gap-3 rounded-lg px-2 py-1.5 transition hover:bg-gray-50"
          >
            {/* Avatar */}
            <Image
              width={40}
              height={40}
              className="h-10 w-10 rounded-full object-cover"
              src={session?.user.image ?? "/profile.png"}
              alt="Imagen de usuario"
            />

            {/* User info */}
            <div className="hidden text-left sm:block">
              <p className="text-sm font-semibold text-gray-900">Admin</p>

              <p className="text-xs text-gray-500">Administrator</p>
            </div>

            <FiChevronDown
              size={16}
              className={`text-gray-400 transition-transform ${
                openMenu ? "rotate-180" : ""
              }`}
            />
          </button>

          {/* Dropdown */}
          {openMenu && (
            <div className="absolute right-0 top-14 w-52 overflow-hidden rounded-xl border border-gray-200 bg-white shadow-lg">
              <div className="border-b border-gray-100 px-4 py-3">
                <p className="text-sm font-semibold text-gray-900">Admin</p>

                <p className="truncate text-xs text-gray-500">
                  admin@example.com
                </p>
              </div>

              <div className="p-2">
                <button
                  type="button"
                  onClick={() => router.push("/profile")}
                  className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-gray-600 transition hover:bg-gray-100 hover:text-gray-900"
                >
                  <FiUser size={17} />

                  <span>Profile</span>
                </button>

                <button
                  type="button"
                  className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-gray-600 transition hover:bg-gray-100 hover:text-gray-900"
                >
                  <FiSettings size={17} />

                  <span>Settings</span>
                </button>

                <div className="my-1 border-t border-gray-100" />

                <button
                  type="button"
                  className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-red-600 transition hover:bg-red-50"
                >
                  <FiLogOut size={17} />

                  <span>Logout</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
