"use client";

import { useCategoryChannel } from "@/lib/store/useCategoryChannel";
import { CATEGORIES_CHANNEL } from "@/lib/utils";

export default function CategoriesChannel() {
  const { setCategory, category } = useCategoryChannel();
  const channels = Object.values(CATEGORIES_CHANNEL);
  const count = channels.length;
  const itemWidthPercent = count > 0 ? 100 / count : 0;
  return (
    <div className="bg-light-foreground/10 relative rounded-full">
      <ol className="flex  justify-between">
        {channels.map((text, index) => (
          <li
            className={`${category === index ? "text-white" : "text-light-foreground"} w-full transition-colors duration-500  py-2`}
            key={index}>
            <button
              className="relative z-10 w-full text-center"
              onClick={() =>
                setCategory(index as keyof typeof CATEGORIES_CHANNEL)
              }>
              {text}
            </button>
          </li>
        ))}
      </ol>{" "}
      <div
        style={{
          left: `${category * itemWidthPercent}%`,
          width: `${itemWidthPercent}%`,
        }}
        aria-hidden
        className="absolute inset-y-0 bg-primary rounded-full transition-all duration-500 "></div>
    </div>
  );
}
