"use client";
import { useSession } from "@/app/lib/auth-client";
import { Button } from "@/app/components/index";
import Link from "next/link";

export const ObtenerSessionCliente = () => {
  const { data: session, isPending } = useSession();

  if (isPending) {
    return <Button className="opacity-50">Get started </Button>;
  }

  console.log("SESSION:", session);
  console.log("PENDING:", isPending);

  const href = session ? "/profile" : "/auth/login";

  return (
    <div>
      <Button>
        <Link href={href}>Get Started</Link>
      </Button>

      {session && (
        <p className="flex items-center gap-2">
          <span
            data-role={session.user.role}
            className="size-4 rounded-full animate-pulse data-[role=USER]:bg-blue-600 data-[role=ADMIN]:bg-red-500"
          ></span>
          Bienvenida, {session.user.name}
        </p>
      )}
    </div>
  );
};
