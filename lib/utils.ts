export function check_NEXT_PUBLIC_API_URL() {
  if (!process.env.NEXT_PUBLIC_API_URL) {
    throw new Error("API URL IS NOT DEFINED");
  } else {
    return process.env.NEXT_PUBLIC_API_URL;
  }
}

export const ERROR_STROKES = {
  0: "Username is undefined",
  1: "Email is undefined",
  2: "Password is undefined",
  3: "Email must has a @ , .",
  4: "Password min length 6",
  5: "Server Error",
  6: "Email or password are invalid",
};
export const CATEGORIES_CHANNEL = {
  0: "All chat",
  1: "Groups",
  2: "Contacts",
};
