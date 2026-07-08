import { cookies } from "next/headers";
import { auth } from "@/lib/actions/auth";

import Header from "./_components/Header";
import ProfileForm from "./_components/ProfileForm";
import { Suspense } from "react";
import Theme from "./_components/Theme";

export default async function Page() {
  const cookie = (await cookies()).get("sessionToken");
  const authorized = auth("server", cookie);
  return (
    <div className="p-5  starting:opacity-0 opacity-100 transition-opacity duration-500">
      <Header />
      <main>
        <Suspense fallback="loading">
          {" "}
          <ProfileForm profilePromise={authorized} />
        </Suspense>
        <h2 className="mt-5">Setting Themes</h2>
        <Theme />
      </main>
    </div>
  );
}
