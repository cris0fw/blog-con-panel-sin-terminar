import { ReturnButton } from "@/app/components/index";

const page = () => {
  return (
    <div className="px-8 py-16 container mx-auto max-w-screen-lg space-y-8">
      <div className="space-y-8">
        <ReturnButton href="/profile" label="profile" />

        <h1 className="text-3xl font-bold">Admin dashboard</h1>

        <p className="p-2 rounded-md text-lg bg-red-700 text-white font-bold">
          FORBIDDEN
        </p>
      </div>
    </div>
  );
};

export default page;
