import { getAuth } from "@/app/actions/get-auth";
import { ChangesForm } from "@/app/components/changes-form";

export default async function Page() {

  const { user } = await getAuth();

  return (
    <div>
      <h1>Dashboard</h1>
      <p>Hello {user?.firstName}</p>
      <ChangesForm userId={user?.id} initialData={user} />
    </div>
  );
}