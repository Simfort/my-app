"use client";
import { UserPlus } from "lucide-react";
import Header from "./Header";
import ChatsContainer from "./ChatsContainer";
import Link from "next/link";
import { socket } from "@/lib/socket";
import { MessageData, User } from "@/lib/types";
import { use, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useProfile } from "@/lib/store/useProfile";
import { useNotifications } from "@/lib/store/useNotifications";
import { notify } from "@/lib/utils";
import { useChats } from "@/lib/store/useChats";

export default function MainScreen({
  profilePromise,
}: {
  profilePromise: Promise<{ data?: User; error?: string }>;
}) {
  const profile = use(profilePromise);
  const { setUser, load } = useProfile();
  const { setChats } = useChats();
  const { setNotification } = useNotifications();
  const router = useRouter();
  useEffect(() => {
    if (profile?.data) {
      setUser(profile.data);
      setChats(profile.data.chats || []);
      socket.emit("join", profile.data.id);
    } else {
      setUser(null);
      router.push("/signup");
    }
    return () => {
      socket.off("join");
    };
  }, [setUser, profile.data, router]);

  useEffect(() => {
    socket.on("message", (data: MessageData) => {
      setNotification(data);
      load();
      notify(`${data.from?.username}:${data.message}`);
    });
    return () => {
      socket.off("message");
    };
  }, []);
  if (profile.data?.id)
    return (
      <div className="md:w-1/2 min-h-screen relative md:mx-auto">
        <Header />{" "}
        <main>
          <ChatsContainer />
        </main>
        <Link
          href={"/find"}
          className="flex fixed bottom-26 active:opacity-50 right-5 py-2 px-4 font-medium bg-primary rounded-full items-center text-white gap-2">
          <UserPlus /> <p className="text-sm">New Chat</p>
        </Link>
      </div>
    );
}
