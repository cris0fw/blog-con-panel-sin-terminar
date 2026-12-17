"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  FiGrid,
  FiUsers,
  FiTag,
  FiPackage,
  FiShoppingCart,
  FiSettings,
  FiLogOut,
  FiChevronRight,
} from "react-icons/fi";
const menuItems = [
  { title: "Dashboard", href: "/admin/dashboard", icon: FiGrid },
  { title: "Users", href: "/admin/users", icon: FiUsers },
  { title: "Categories", href: "/admin/categories", icon: FiTag },
  { title: "post", href: "/admin/posts", icon: FiPackage },
  { title: "Orders", href: "/admin/orders", icon: FiShoppingCart },
];
const systemItems = [
  { title: "Settings", href: "/admin/settings", icon: FiSettings },
];
export function Sidebar() {
  const pathname = usePathname();
  return (
    <aside className="fixed left-0 top-0 z-40 flex h-screen w-64 flex-col border-r border-gray-200 bg-white">
      {/* Logo */}
      <div className="flex h-20 items-center border-b border-gray-200 px-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-black text-white">
            <FiLogOut size={20} />
          </div>
          <div>
            <h1 className="text-lg font-bold text-gray-900">Admin Panel</h1>
            <p className="text-xs text-gray-500"> Management </p>{" "}
          </div>
        </div>
      </div>
      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto px-4 py-6">
        {/* Main */}
        <div>
          <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-gray-400">
            Gestión
          </p>
          <div className="space-y-1">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive =
                pathname === item.href ||
                (item.href !== "/admin" && pathname.startsWith(item.href));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`group flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium transition ${isActive ? "bg-black text-white" : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"}`}
                >
                  <div className="flex items-center gap-3">
                    <Icon size={19} /> <span>{item.title}</span>
                  </div>
                  {isActive && (
                    <FiChevronRight size={16} className="opacity-70" />
                  )}
                </Link>
              );
            })}
          </div>
        </div>
        {/* System */}
        <div className="mt-8">
          <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-gray-400">
            Sistema
          </p>
          <div className="space-y-1">
            {systemItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`group flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium transition ${isActive ? "bg-black text-white" : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"}`}
                >
                  <div className="flex items-center gap-3">
                    <Icon size={19} /> <span>{item.title}</span>
                  </div>
                  {isActive && (
                    <FiChevronRight size={16} className="opacity-70" />
                  )}
                </Link>
              );
            })}
          </div>
        </div>
      </nav>
      {/* User / Logout */}
      <div className="border-t border-gray-200 p-4">
        <div className="mb-3 flex items-center gap-3 rounded-lg bg-gray-50 p-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-900 text-sm font-semibold text-white">
            A
          </div>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-gray-900">
              Admin
            </p>
            <p className="truncate text-xs text-gray-500">Administrator</p>
          </div>
        </div>
        <button
          type="button"
          className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-gray-600 transition hover:bg-red-50 hover:text-red-600"
        >
          <FiLogOut size={19} /> <span>Logout</span>
        </button>
      </div>
    </aside>
  );
}
