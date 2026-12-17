import { headers } from "next/headers";
import { auth } from "@/app/lib/auth";
import { SignOut, ReturnButton, FormUploadthing } from "@/app/components/index";
import { redirect } from "next/navigation";

const Profile = async () => {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) redirect("/auth/login");
  return (
    <div>
      <SignOut />

      <ReturnButton href="/" label="Home" />

      <pre className="text-sm overflow-clip">
        {JSON.stringify(session, null, 2)}
      </pre>
      <div className="mt-10">
        <FormUploadthing />
      </div>
    </div>
  );
};

export default Profile;
