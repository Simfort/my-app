import type { SignUpActionState } from "../types";
import { check_NEXT_PUBLIC_API_URL } from "../utils";

export async function signup(
  state: SignUpActionState,
  fd: FormData,
): Promise<SignUpActionState> {
  const username = (fd.get("username") as string).trim();
  const password = (fd.get("password") as string).trim();
  const email = (fd.get("email") as string).trim();
  const data = { username, password, email };
  try {
    if (!username) {
      return { data, errorType: 0, success: false };
    }
    if (!password) {
      return { data, errorType: 2, success: false };
    }
    if (password.length < 6) {
      return { data, errorType: 4, success: false };
    }
    if (!~email.indexOf(".", email.indexOf("@") + 1)) {
      return { data, errorType: 3, success: false };
    }

    const apiUrl = check_NEXT_PUBLIC_API_URL();
    const response = await fetch(`${apiUrl}/user/signup`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        username,
        password,
        email,
      }),
      credentials: "include",
    });
    if (response.ok) {
      return {
        success: true,
        data: {
          username,
          password,
          email,
        },
      };
    } else if (response.status === 409) {
      return { errorType: 7, success: false, data };
    }
    return { errorType: 5, success: false, data };
  } catch (error) {
    console.error(error);
    return { data, errorType: 5, success: false };
  }
}
