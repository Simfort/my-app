"use client";

import SendMessage from "./SendMessage";

import { useMessages } from "@/lib/store/useMessages";
import { useEffect, useRef } from "react";
import MessageSkeleton from "./Skeletons/MessagesSkeleton";
import MessageItem from "./MessageItem";

export default function ChatContainer() {
  const { messages } = useMessages();
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    scrollTo(0, document.body.scrollHeight);
  }, [messages]);
  if (!messages) return <MessageSkeleton />;
  return (
    <div
      ref={scrollRef}
      className="flex flex-col w-full h-full items-center  p-4">
      {messages.length ? (
        <ul className="flex w-full flex-col gap-5">
          {messages.map((data, index) => (
            <MessageItem key={index + data.fromId} data={data} />
          ))}
        </ul>
      ) : (
        <div className="text-center max-w-xs w-full">
          <p className="text-light-foreground mb-4 text-sm sm:text-base">
            Say hi! Start the conversation.
          </p>
          <button
            type="button"
            className="bg-primary/10 hover:bg-primary/20 text-primary px-4 py-2 rounded-lg font-medium transition-colors border border-primary/20">
            Hi
          </button>
        </div>
      )}
    </div>
  );
}
