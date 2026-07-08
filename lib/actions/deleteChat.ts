import { check_NEXT_PUBLIC_API_URL } from "../utils";

export async function deleteChat(id: string) {
  try {
    const res = await fetch(`${check_NEXT_PUBLIC_API_URL()}/chat/${id}`, {
      method: "DELETE",
    });

    return res.json();
  } catch (error) {
    console.error(error);
  }
}
