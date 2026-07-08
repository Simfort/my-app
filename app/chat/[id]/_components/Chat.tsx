"use client";
import { useChat } from "@/lib/store/useChat";
import { useProfile } from "@/lib/store/useProfile";
import { Chat as ChatT, User } from "@/lib/types";
import { use, useEffect, useState } from "react";
import ChatContainer from "./ChatContainer";
import { useRouter } from "next/navigation";
import { socket } from "@/lib/socket";
import { useMessages } from "@/lib/store/useMessages";
import { formatDateWithTime } from "@/lib/utils";
import ProfileUser from "./ProfileUser";
import SendMessage from "./SendMessage";

export default function Chat({
  authPromise,
  chatPromise,
}: {
  authPromise: Promise<{ data?: User; error?: string }>;
  chatPromise: Promise<{ data: ChatT; yourId: string }>;
}) {
  const { setUser } = useProfile();
  const { setChat } = useChat();
  const { setMessages, messages } = useMessages();
  const router = useRouter();
  const profile = use(authPromise);
  const chat = use(chatPromise);

  const [startPos, setStartPos] = useState({ x: 0 });
  const [swiped, setSwiped] = useState<"left" | "right" | null>(null);

  useEffect(() => {
    if (profile.data) {
      socket.emit("join", profile?.data.id);
      setUser(profile.data);
    } else {
      setUser(null);
      router.push("/signup");
    }
    return () => {
      socket.off("join");
    };
  }, [profile]);
  useEffect(() => {
    socket.on("deleteMessage", (message) => {
      if (message.id) {
        const deletedMessageIndex = messages.findIndex(
          (item) => item.id === message.id,
        );
        const newMessages = [
          ...messages.slice(0, deletedMessageIndex),
          ...messages.slice(deletedMessageIndex + 1),
        ];
        setMessages(newMessages);
      }
    });
    return () => {
      socket.off("deleteMessage");
    };
  }, [messages]);
  useEffect(() => {
    if (chat.data) {
      setChat(chat.data);
      if (chat.data.messages.length) setMessages(chat.data.messages);
    } else setChat(null);
  }, [chat]);

  function handlePointerDown(e: React.PointerEvent<HTMLDivElement>) {
    e.preventDefault();
    const xPos = e.clientX;
    setStartPos({ x: xPos });
  }
  function handlePointerMove(e: React.PointerEvent<HTMLDivElement>) {
    e.preventDefault();
    if (startPos.x) {
      const currentPosX = e.clientX;
      const diffX = startPos.x - currentPosX;
      console.log(diffX, startPos.x, currentPosX);
      if (diffX > 5) {
        setSwiped("left");
      } else {
        setSwiped((prev) => {
          if (prev === "left") {
            return "right";
          }
          return null;
        });
      }
    }
  }
  return (
    <>
      <div
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={() => setStartPos({ x: 0 })}
        className={`${swiped === "left" ? "-translate-x-full" : "translate-x-0"} transition-transform duration-500 h-full mt-2 flex flex-col  w-full  items-center pb-25  bg-background  p-5 rounded-t-[50px] min-h-screen`}>
        <div className="bg-secondary  rounded-full inline-block text-light-foreground/50 absolute p-2 -top-5 ">
          {formatDateWithTime(chat.data?.messages[0]?.createdAt) || "Today"}
        </div>
        <ChatContainer />
      </div>
      <div
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={() => setStartPos({ x: 0 })}
        className={`${swiped === "left" ? "translate-x-0" : "translate-x-full"} flex items-center justify-center w-full transition-transform duration-500   z-10 fixed top-0 left-0 h-screen bg-background`}>
        <ProfileUser />
      </div>{" "}
    </>
  );
}
