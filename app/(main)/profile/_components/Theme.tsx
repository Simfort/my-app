"use client";
import useTheme from "@/lib/hooks/useTheme";

import { COLORS_THEME } from "@/lib/utils";

export default function Theme() {
  const { setTheme, theme } = useTheme();
  return (
    <ul className="flex gap-5 mt-5 flex-wrap items-center justify-center">
      {COLORS_THEME.map((themeItem, index) => (
        <li
          className={`${themeItem.theme === theme ? "border-primary" : ""} border flex items-center p-1 rounded-lg `}
          key={themeItem.theme}>
          <button
            aria-label={`Theme ${themeItem.theme}`}
            onClick={() => setTheme(themeItem.theme)}>
            <ol className="flex">
              {themeItem.colors.map((color) => (
                <li
                  key={color}
                  style={{ backgroundColor: color }}
                  className={`h-10 w-5`}></li>
              ))}
            </ol>
          </button>
        </li>
      ))}
    </ul>
  );
}
