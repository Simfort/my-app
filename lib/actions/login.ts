import type { LoginActionState } from "../types";
import { check_NEXT_PUBLIC_API_URL } from "../utils";

export async function login(
  state: LoginActionState,
  fd: FormData,
): Promise<LoginActionState> {
  const password = (fd.get("password") as string).trim();
  const email = (fd.get("email") as string).trim();
  const data = { password, email };
  try {
    if (!password) {
      return { data, errorType: 2, success: false };
    }
    if (password.length < 6) {
      return { data, errorType: 4, success: false };
    }
    if (!~email.indexOf(".", email.indexOf("@") + 1)) {
      return { data, errorType: 3, success: false };
    }
    if (!email) {
      return { data, errorType: 1, success: false };
    }

    const apiUrl = check_NEXT_PUBLIC_API_URL();
    const response = await fetch(`${apiUrl}/user/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        password,
        email,
      }),
      credentials: "include",
    });
    if (response.ok) {
      return {
        success: true,
        data: {
          password,
          email,
        },
      };
    }
    if (response.status === 404) {
      return { errorType: 6, success: false, data };
    }

    return { errorType: 5, success: false, data };
  } catch (error) {
    console.error(error);
    return { data, errorType: 5, success: false };
  }
}
