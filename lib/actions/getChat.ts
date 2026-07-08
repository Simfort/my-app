import { check_NEXT_PUBLIC_API_URL } from "../utils";

export async function getChat(
  chatId: string,
  cookie?: { name: string; value: string },
) {
  const res = await fetch(`${check_NEXT_PUBLIC_API_URL()}/chat/${chatId}`, {
    headers: {
      Cookie: `${cookie?.name}=${cookie?.value}`,
    },
    cache: "force-cache",
  });
  const data = await res.json();
  return data;
}
