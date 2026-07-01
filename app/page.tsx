"use client";
import { useEffect } from "react";
import MainScreen from "./_components/MainScreen/MainScreen";
import { useProfile } from "@/lib/store/useProfile";

export default function Home() {
  const { status, load } = useProfile();
  useEffect(() => {
    load();
  }, []);
  if (status === "loading") {
    return "loading";
  }
  return (
    <div className="p-5">
      <MainScreen />
    </div>
  );
}
