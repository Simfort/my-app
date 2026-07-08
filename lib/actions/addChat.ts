import { check_NEXT_PUBLIC_API_URL } from "../utils";

export async function addChat(users: { id: string }[]) {
  const apiUrl = check_NEXT_PUBLIC_API_URL();
  const res = await fetch(`${apiUrl}/chat`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ users }),
  });

  if (!res.ok) {
    const errData = await res.json().catch(() => ({}));
    throw new Error(errData.error || "Failed to create chat");
  }

  return res.json();
}
