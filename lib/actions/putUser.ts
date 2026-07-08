import { PutUserState } from "../types";
import { check_NEXT_PUBLIC_API_URL, toBase64 } from "../utils";

export async function putUser(
  state: PutUserState,
  fd: FormData,
): Promise<PutUserState> {
  try {
    const username = fd.get("username") as string;
    const email = fd.get("email") as string;
    const imageFile = fd.get("image");

    let imageBase64: string | undefined = undefined;

    if (imageFile instanceof File) {
      imageBase64 = await toBase64(imageFile);
    }

    await fetch(`${check_NEXT_PUBLIC_API_URL()}/user/update`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        username,
        email,
        image: imageBase64, // строка base64
      }),
      credentials: "include",
    });

    return {
      data: {
        username,
        email,
        image: imageBase64 ? `data:image/png;base64,${imageBase64}` : undefined,
      },
    };
  } catch (error) {
    console.error(error);
    return { data: state.data, error: "Server Error" };
  }
}
