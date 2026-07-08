"use client";
import { ArrowLeft, Filter, Settings } from "lucide-react";
import FindUser from "./FindUser";
import { useRouter } from "next/navigation";

export default function Header() {
  const router = useRouter();
  return (
    <header className="flex flex-col  gap-7">
      <div className="flex justify-between items-center">
        <button
          aria-label="Back"
          onClick={() => router.push("/")}
          className="p-2 rounded-full bg-light-foreground/10">
          <ArrowLeft />
        </button>
        <h3 id="find-users" className="text-2xl">
          Find Users
        </h3>{" "}
        <button
          aria-label="Filter"
          className="p-2 rounded-full bg-light-foreground/10">
          <Filter />
        </button>
      </div>
      <FindUser />
    </header>
  );
}
