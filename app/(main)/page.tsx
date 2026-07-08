import MainScreen from "./_components/MainScreen/MainScreen";

import { cookies } from "next/headers";
import { auth } from "@/lib/actions/auth";
import { Suspense } from "react";
import HeaderSkeleton from "./_components/MainScreen/Skeletons/HeaderSkeleton";
import ChatsContainerSkeleton from "./_components/MainScreen/Skeletons/ChatContainerSkeleton";

export default async function Home() {
  const cookie = (await cookies()).get("sessionToken");
  const authorized = auth("server", cookie);

  return (
    <div className="p-5 min-h-screen starting:opacity-0 pb-20 opacity-100 transition-opacity duration-500">
      <Suspense
        fallback={
          <>
            <HeaderSkeleton />
            <ChatsContainerSkeleton />
          </>
        }>
        <MainScreen profilePromise={authorized} />
      </Suspense>
    </div>
  );
}
