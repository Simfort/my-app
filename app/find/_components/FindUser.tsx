"use client";

import { useDebouncedValue } from "@/lib/hooks/useDebouncedValue";
import { useUsers } from "@/lib/store/useUsers";

import { useEffect, useState } from "react";

export default function FindUser() {
  const [text, setText] = useState("");
  const debouncedValue = useDebouncedValue(text, 500);
  const { setUsers } = useUsers();

  useEffect(() => {
    setUsers(debouncedValue, 0);
  }, [debouncedValue, setUsers]);
  return (
    <input
      aria-describedby="find-users"
      onChange={(e) => setText(e.target.value)}
      value={text}
      placeholder="David Lemondz..."
      type="text"
      className="w-full px-5 py-3 shadow outline-0 rounded-md"
    />
  );
}
