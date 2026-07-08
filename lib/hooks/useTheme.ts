import { useEffect, useState } from "react";
import { Themes } from "../types";

export default function useTheme() {
  const [theme, setTheme] = useState<Themes | null>(null);
  useEffect(() => {
    if (window) {
      if (theme) {
        localStorage.setItem("theme", `theme-${theme}`);
        document.body.classList = `theme-${theme}`;
      }
    }
  }, [theme]);
  return { theme, setTheme };
}
