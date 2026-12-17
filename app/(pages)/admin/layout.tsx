import React from "react";
import { Sidebar, Header } from "@/app/components/index";
import { requireAdmin } from "@/app/lib/auth-guard";

interface props {
  children: React.ReactNode;
}

const layout = async ({ children }: props) => {
  await requireAdmin();

  return (
    <div className="min-h-screen bg-gray-100">
      <Sidebar />

      <div className="ml-64">
        <Header />

        <main className="p-8">{children}</main>
      </div>
    </div>
  );
};

export default layout;
