"use client";
import { useNavFooter } from "@/lib/store/useNavFooter";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function Header() {
  const { setSelected } = useNavFooter();
  return (
    <header className="flex gap-5">
      <Link aria-label="Back" onClick={() => setSelected(0)} href={"/"}>
        <ArrowLeft />
      </Link>
      <h2>Edit Profile</h2>
    </header>
  );
}
