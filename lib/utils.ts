import { ColorTheme } from "./types";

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
  7: "Email is used",
};
export const CATEGORIES_CHANNEL = {
  0: "All chat",
  1: "Groups",
  2: "Contacts",
};
export function formatDateWithTime(dateStr?: string | Date) {
  if (!dateStr) return "Today";

  const date = new Date(dateStr);
  if (isNaN(date.getTime())) return "Today";

  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());

  const diffMs = date.getTime() - today.getTime();
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  if (diffDays === 0) {
    return date.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });
  }

  if (diffDays === -1) {
    return "Yesterday";
  }

  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });
}

export const COLORS_THEME: ColorTheme[] = [
  {
    theme: "light",
    colors: [
      "#ffffff",
      "#171717",
      "#767676",
      "rgb(93, 0, 255)",
      "rgba(93, 0, 255, 0.807)",
      "rgb(247, 242, 255)",
    ],
  },
  {
    theme: "dark",
    colors: [
      "#121212",
      "#e0e0e0",
      "#a0a0a0",
      "rgb(140, 60, 255)",
      "rgba(140, 60, 255, 0.7)",
      "rgb(30, 30, 40)",
    ],
  },
  {
    theme: "night",
    colors: [
      "#0b0b15",
      "#d0d0e0",
      "#888",
      "rgb(80, 100, 255)",
      "rgba(80, 100, 255, 0.6)",
      "rgb(15, 15, 25)",
    ],
  },
  {
    theme: "soft-purple",
    colors: [
      "#f8f3ff",
      "#2b1f40",
      "#665588",
      "rgb(120, 50, 200)",
      "rgba(120, 50, 200, 0.75)",
      "rgb(235, 225, 250)",
    ],
  },
];

export function notify(message: string) {
  if (!("Notification" in window)) {
    alert("This browser does not support desktop notification");
  } else if (Notification.permission === "granted") {
    const notification = new Notification(message);
    // …
  } else if (Notification.permission !== "denied") {
    Notification.requestPermission().then((permission) => {
      if (permission === "granted") {
        const notification = new Notification(message);
      }
    });
  }
}
export function toBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = reject;
  });
}
