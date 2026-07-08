import type { User } from "../types";
import { check_NEXT_PUBLIC_API_URL } from "../utils";

export const auth = async (
  type?: "server" | "client",
  cookie?: { name: string; value: string },
): Promise<{ data?: User; error?: string }> => {
  const apiUrl = check_NEXT_PUBLIC_API_URL();
  const request = new Request(
    `${apiUrl}/user/auth`,
    type === "server"
      ? {
          headers: {
            Cookie: `${cookie?.name}=${cookie?.value}`,
          },
          cache: "force-cache",
        }
      : {
          credentials: "include",
          cache: "force-cache",
        },
  );
  const res = await fetch(request);
  const data = await res.json();

  if (!res.ok) return { error: data.error };

  return data;
};

export type AuthData = ReturnType<typeof auth>;
