import { check_NEXT_PUBLIC_API_URL, formatDateWithTime } from "../../lib/utils";
import { describe, expect, test } from "vitest";

describe("Testing formatDateWithTime(dateStr?: string | Date)", () => {
  const today = new Date();
  test("If arguments undefined", () => {
    expect(formatDateWithTime()).toBe("Today");
  });
  test("If arguments is NaN", () => {
    expect(formatDateWithTime("No number arg")).toBe("Today");
  });
  test("If date yesterday", () => {
    const yesterday = new Date(today.getTime() - 24 * 60 * 60 * 1000);
    expect(formatDateWithTime(yesterday)).toBe("Yesterday");
  });
  test("Right correct date", () => {
    const todayDate = new Date(today.getTime());
    const result = formatDateWithTime(todayDate);
    expect(result).toMatch(/^\d{1,2}:\d{2}\s(AM|PM)$/);
  });
});

describe("check_NEXT_PUBLIC_API_URL", () => {
  test("If have EXT_PUBLIC_API_URL  ", () => {
    const originalValue = process.env.NEXT_PUBLIC_API_URL;
    process.env.NEXT_PUBLIC_API_URL = "http://localhost:3000/api";

    expect(check_NEXT_PUBLIC_API_URL()).toBe("http://localhost:3000/api");

    process.env.NEXT_PUBLIC_API_URL = originalValue;
  });

  test("Throw error if NEXT_PUBLIC_API_URL - undefined", () => {
    const originalValue = process.env.NEXT_PUBLIC_API_URL;
    delete process.env.NEXT_PUBLIC_API_URL; // или process.env.NEXT_PUBLIC_API_URL = undefined;

    expect(() => check_NEXT_PUBLIC_API_URL()).toThrow("API URL IS NOT DEFINED");

    process.env.NEXT_PUBLIC_API_URL = originalValue;
  });
});
