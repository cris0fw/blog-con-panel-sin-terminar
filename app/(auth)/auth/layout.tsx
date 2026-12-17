import React from "react";

interface props {
  children: React.ReactNode;
}

const layout = async ({ children }: props) => {
  return (
    <main className="min-h-screen bg-slate-950 flex items-center justify-center py-10 px-4">
      <div className="w-full max-w-md">{children}</div>
    </main>
  );
};

export default layout;
