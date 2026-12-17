import React from "react";
import { requireAuth } from "@/app/lib/auth-guard";
import { Navbar } from "@/app/components/index";

interface Props {
  children: React.ReactNode;
}

const layout = async ({ children }: Props) => {
  await requireAuth();

  return (
    <div>
      <Navbar />
      {children}
    </div>
  );
};

export default layout;
