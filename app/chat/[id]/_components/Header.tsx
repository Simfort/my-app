"use client";

import { useMessages } from "@/lib/store/useMessages";
import { Chat } from "@/lib/types";
import { ArrowLeft, ColumnsSettings } from "lucide-react";
import Link from "next/link";
import { use, useEffect, useState } from "react";

export default function Header({
  chatPromise,
}: {
  chatPromise: Promise<{ data: Chat; yourId: string }>;
}) {
  const chat = use(chatPromise);
  const [flag, setFlag] = useState(false);
  const { setMessages } = useMessages();
  const secondeUser = chat.data.users.find((user) => user.id !== chat.yourId);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.pageYOffset;

      setFlag(scrollTop >= 100);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <header
      className={`flex sticky top-0 z-10 p-5 pt-10 justify-between transition-colors duration-300 ${
        flag ? "bg-background" : "bg-transparent"
      }`}>
      <Link
        onClick={() => setMessages([])}
        className="bg-secondary rounded-full p-2"
        aria-label="Back"
        href={"/"}>
        <ArrowLeft />
      </Link>
      <div className="flex items-center gap-2">
        <h2 className="capitalize text-2xl">{secondeUser?.username}</h2>
        <p role="status">
          {secondeUser?.online ? (
            <span className="bg-green-300/50 text-sm p-2 rounded-lg text-green-900 border border-green-200">
              Online
            </span>
          ) : (
            <span className="bg-light-foreground/50 text-sm p-2 rounded-lg text-light-foreground border ">
              Offline
            </span>
          )}
        </p>
      </div>
    </header>
  );
}
