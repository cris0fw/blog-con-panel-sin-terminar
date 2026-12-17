"use client";
import Link from "next/link";
import { useSession, authClient } from "@/app/lib/auth-client";
import Image from "next/image";
import { useState } from "react";
import { useRouter } from "next/navigation";

export const Navbar = () => {
  const { data: session, isPending } = useSession();
  const [open, setOpen] = useState(false);
  const router = useRouter();

  const handleSignOut = async () => {
    try {
      await authClient.signOut({
        fetchOptions: {
          onError: (err) => {
            console.log(err.error.message);
          },
          onSuccess: () => {
            router.push("/");
          },
        },
      });
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <header className="sticky top-0 z-50 border-b bg-white">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <span className="text-2xl font-bold text-blue-600">{"</>"}</span>

          <span className="text-xl font-bold text-gray-900">DevBlog</span>
        </Link>

        {/* Navegación */}
        <nav className="hidden items-center gap-8 md:flex">
          <Link href="/" className="text-sm font-medium text-blue-600">
            Inicio
          </Link>

          <Link
            href="/categorias"
            className="text-sm font-medium text-gray-600 transition hover:text-blue-600"
          >
            Categorías
          </Link>

          <Link
            href="/sobre-nosotros"
            className="text-sm font-medium text-gray-600 transition hover:text-blue-600"
          >
            Sobre nosotros
          </Link>

          <Link
            href="/contacto"
            className="text-sm font-medium text-gray-600 transition hover:text-blue-600"
          >
            Contacto
          </Link>
        </nav>

        {/* Acciones */}
        <div className="flex items-center gap-3">
          {/* Buscador */}
          <div className="hidden items-center rounded-full border bg-gray-50 px-4 py-2 lg:flex">
            <input
              type="text"
              placeholder="Buscar artículos..."
              className="w-40 bg-transparent text-sm outline-none placeholder:text-gray-400"
            />

            <span className="text-gray-500">🔍</span>
          </div>

          {/* Tema */}
          <button
            type="button"
            className="hidden h-9 w-9 items-center justify-center rounded-full border text-sm transition hover:bg-gray-100 sm:flex"
            aria-label="Cambiar tema"
          >
            🌙
          </button>

          {/* Usuario */}
          {session?.user ? (
            <div className="relative">
              {/* Botón del usuario */}
              <button
                type="button"
                onClick={() => setOpen(!open)}
                className="flex items-center gap-2 rounded-full p-1 transition hover:bg-gray-100"
              >
                <Image
                  width={40}
                  height={40}
                  className="h-10 w-10 rounded-full object-cover"
                  src={session.user.image ?? "/profile"}
                  alt="Imagen de usuario"
                />

                <span className="hidden text-sm font-medium text-gray-700 sm:block">
                  {session.user.name}
                </span>
              </button>

              {/* Dropdown */}
              {open && (
                <div className="absolute right-0 mt-2 w-56 rounded-lg border bg-white py-2 shadow-lg">
                  {/* Nombre */}
                  <div className="border-b px-4 py-3">
                    <p className="text-sm font-semibold text-gray-900">
                      {session.user.name}
                    </p>

                    <p className="truncate text-xs text-gray-500">
                      {session.user.email}
                    </p>
                  </div>

                  {/* Settings */}
                  <Link
                    href="/settings"
                    onClick={() => setOpen(false)}
                    className="block px-4 py-2 text-sm text-gray-700 transition hover:bg-gray-100"
                  >
                    ⚙️ Settings
                  </Link>

                  {/* Mis posts */}
                  <Link
                    href="/posts/misPost"
                    onClick={() => setOpen(false)}
                    className="block px-4 py-2 text-sm text-gray-700 transition hover:bg-gray-100"
                  >
                    📝 Mis posts
                  </Link>

                  {session.user.role === "ADMIN" ? (
                    <Link
                      href="/admin/dashboard"
                      onClick={() => setOpen(false)}
                      className="block px-4 py-2 text-sm text-gray-700 transition hover:bg-gray-100"
                    >
                      Panel
                    </Link>
                  ) : null}

                  {/* Cerrar sesión */}
                  <button
                    type="button"
                    onClick={handleSignOut}
                    className="w-full px-4 py-2 text-left text-sm text-red-600 transition hover:bg-red-50"
                  >
                    🚪 Cerrar sesión
                  </button>
                </div>
              )}
            </div>
          ) : (
            <Link
              href="/auth/login"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-900 text-sm text-white transition hover:bg-blue-600"
              aria-label="Iniciar sesión"
            >
              👤
            </Link>
          )}
        </div>
      </div>
    </header>
  );
};
