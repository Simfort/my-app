import type { User } from "../types";
import { check_NEXT_PUBLIC_API_URL } from "../utils";

export async function auth(): Promise<{ data?: User; error?: string }> {
  const apiUrl = check_NEXT_PUBLIC_API_URL();
  const res = await fetch(`${apiUrl}/user/auth`, {
    credentials: "include",
  });
  const data = await res.json();
  console.log(data);
  if (!res.ok) return { error: data.error };

  return data;
}

export type AuthData = ReturnType<typeof auth>;
