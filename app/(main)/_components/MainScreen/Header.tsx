"use client";
import { useProfile } from "@/lib/store/useProfile";
import { Search, X } from "lucide-react";
import CategoriesChannel from "./CategoriesChannel";
import HeaderSkeleton from "./Skeletons/HeaderSkeleton";
import { useEffect, useRef, useState } from "react";
import { useChats } from "@/lib/store/useChats";

export default function Header() {
  const { profile, status } = useProfile();
  const { setChats } = useChats();
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [modalFlag, setModalFlag] = useState(false);
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setChats(
      profile!.chats!.filter((chat) => {
        const secondUser = chat.users.find((user) => user.id !== profile?.id);
        console.log(
          secondUser?.username.toLowerCase().includes(e.target.value),
        );
        return secondUser?.username.toLowerCase().includes(e.target.value);
      }),
    );
  };
  useEffect(() => {
    if (modalFlag && inputRef.current) inputRef.current?.focus();
  }, [modalFlag]);
  if (status === "loading") return <HeaderSkeleton />;
  return (
    <header className="flex relative flex-col gap-5">
      <div className="flex justify-between items-center">
        <div>
          <h5 className="text-lg text-foreground/50">Hello</h5>
          <h3 className="text-3xl capitalize">{profile?.username}</h3>
        </div>
        {modalFlag && (
          <div
            role="dialog"
            aria-modal
            aria-live="polite"
            key={"modal-search"}
            className="absolute top-full right-0 mt-2 w-full max-w-xs md:max-w-sm bg-background border border-accent/20 rounded-xl shadow-xl z-50 overflow-hidden  starting:opacity-0 opacity-100  duration-200">
            <label id="label-search" className="border-b border-accent/10">
              <h3 className="font-semibold px-2 pb-2 text-sm">Search User</h3>
            </label>
            <input
              ref={inputRef}
              aria-labelledby="label-search"
              onChange={handleChange}
              type="text"
              placeholder="John Smith..."
              className="w-full px-4 py-3 text-sm border-none outline-none bg-transparent focus:ring-1 focus:ring-accent"
            />
          </div>
        )}
        <button
          aria-label={
            modalFlag ? "Close search menu users" : "Open search menu users"
          }
          onClick={() => setModalFlag(!modalFlag)}
          className="p-2 rounded-full relative z-2 bg-light-foreground/10">
          {modalFlag ? <X /> : <Search />}
        </button>
      </div>
      <CategoriesChannel />
    </header>
  );
}
