import { cookies } from "next/headers";
import SignUpForm from "./_components/SignUpForm";
import { auth } from "@/lib/actions/auth";
import { redirect } from "next/navigation";

export default async function Page() {
  const cookie = (await cookies()).get("sessionToken");
  const authorized = await auth("server", cookie);
  if (authorized.data?.id) {
    redirect("/");
  }
  return <SignUpForm />;
}
