"use client";
import { useProfile } from "@/lib/store/useProfile";
import { Search } from "lucide-react";
import CategoriesChannel from "./CategoriesChannel";

export default function Header() {
  const { profile } = useProfile();

  return (
    <header className="flex flex-col gap-5">
      <div className="flex justify-between items-center">
        <div>
          <h5 className="text-lg text-foreground/50">Hello</h5>
          <h3 className="text-3xl capitalize">{profile!.username}</h3>
        </div>
        <button className="p-2 rounded-full bg-light-foreground/10">
          <Search />
        </button>
      </div>
      <CategoriesChannel />
    </header>
  );
}
