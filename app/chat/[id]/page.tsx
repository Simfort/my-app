import { auth } from "@/lib/actions/auth";
import { getChat } from "@/lib/actions/getChat";
import { cookies } from "next/headers";

import Header from "./_components/Header";
import { Suspense } from "react";
import Chat from "./_components/Chat";
import HeaderSkeleton from "./_components/Skeletons/HeaderSkeleton";
import ChatSkeleton from "./_components/Skeletons/ChatSkeleton";
import SendMessage from "./_components/SendMessage";
import { Metadata, ResolvingMetadata } from "next";
import { Chat as ChatT } from "@/lib/types";

export async function generateMetadata(
  { params }: { params: Promise<{ id: string }> },
  parent: ResolvingMetadata,
): Promise<Metadata> {
  try {
    const cookie = (await cookies()).get("sessionToken");
    const chatId = (await params).id;
    const chat: { data: ChatT; yourId: string } = await getChat(chatId, cookie);
    const username =
      chat.data.users.find((user) => user.id !== chat.yourId)?.username || "";
    const capitalizeUsername =
      username[0].toLocaleUpperCase() + username?.slice(1);
    return {
      title: `${capitalizeUsername} chat`,
      description: `Takling with ${capitalizeUsername} in the chat!`,
    };
  } catch (error) {
    console.error(error);
    return {
      title: "Blurry",
      description: "Welcome to chat",
    };
  }
}

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const cookie = (await cookies()).get("sessionToken");
  const authorized = auth("server", cookie);
  const chatId = (await params).id;
  const chat = getChat(chatId, cookie);
  return (
    <div className="bg-secondary relative w-full min-h-screen starting:opacity-0 opacity-100 transition-opacity duration-500">
      <Suspense fallback={<HeaderSkeleton />}>
        {" "}
        <Header chatPromise={chat} />
      </Suspense>{" "}
      <Suspense fallback={<ChatSkeleton />}>
        <Chat authPromise={authorized} chatPromise={chat} /> <SendMessage />
      </Suspense>
    </div>
  );
}
