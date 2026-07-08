"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useEffect, useState } from "react";

const queryClient = new QueryClient();

export default function Provider({ children }: { children: React.ReactNode }) {
  const [mount, setMount] = useState(false);

  useEffect(() => {
    if (window) {
      document.body.classList = localStorage.getItem("theme") || "theme-light";
      setMount(true);
    }
  }, []);
  if (!mount) return null;
  return (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  );
}
