import { useProfile } from "@/lib/store/useProfile";
import { MessageData } from "@/lib/types";
import { useState, useRef, useEffect } from "react";
import OpenMenu from "./OpenMenu";

import { CircleHelp, Loader } from "lucide-react";

export default function MessageItem({ data }: { data: MessageData }) {
  const { profile } = useProfile();
  const createdAt = new Date(data.createdAt);
  const minutes = createdAt.getMinutes();
  const hours = createdAt.getHours();

  const [openMenu, setOpenMenu] = useState(false);
  const [statusImage, setStatusImage] = useState<
    "loading" | "loaded" | "error"
  >("loaded");

  const imageRef = useRef<HTMLImageElement | null>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const containerRef = useRef<HTMLLIElement | null>(null);
  const yourMessage = data.fromId === profile?.id;

  const handlePointerDown = () => {
    if (!navigator.vibrate) {
      console.warn("Vibration API not supported");
      return;
    }

    if (!yourMessage) return;
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    navigator.vibrate(500);
    timeoutRef.current = setTimeout(() => {
      setOpenMenu(true);
    }, 500);
  };

  const handlePointerUpOrLeave = () => {
    if (!yourMessage) return;
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
  };
  useEffect(() => {
    const handleClick = (ev: PointerEvent) => {
      if (!yourMessage) return;
      if (openMenu) {
        const target = ev.target as Element;

        if (
          containerRef.current?.contains(target) &&
          containerRef.current !== target
        ) {
          return;
        }
        setOpenMenu(false);
      }
    };
    if (openMenu) {
      document.addEventListener("click", handleClick);
    }

    return () => {
      document.removeEventListener("click", handleClick);
    };
  }, [openMenu, yourMessage]);
  useEffect(() => {
    const imageData = new Image(200, 200);
    imageData.src = data.image as string;
    imageData.onload = () => {
      setStatusImage("loaded");
    };
    imageData.onerror = () => {
      setStatusImage("error");
    };
  }, [data.image]);
  return (
    <li
      ref={containerRef}
      onContextMenu={(e) => {
        e.preventDefault();
        if (!yourMessage) return;
        setOpenMenu(true);
      }}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUpOrLeave}
      onPointerLeave={handlePointerUpOrLeave}
      className={`relative flex gap-2  flex-col ${yourMessage ? "items-end" : "items-start"}`}>
      {data.image &&
        (statusImage == "loaded" ? (
          <img
            ref={imageRef}
            onClick={(e) => {
              e.currentTarget.requestFullscreen();
            }}
            src={data.image as string}
            alt={`Image message ${data.from?.username || "user"}`}
            width={200}
            height={200}
            className="rounded-lg"
          />
        ) : statusImage === "loading" ? (
          <div
            aria-label="Image loading"
            className="size-50 rounded-lg flex items-center justify-center bg-light-foreground/20">
            <Loader size={50} className="text-light-foreground animate-spin" />
          </div>
        ) : (
          <div
            aria-label="Image error"
            className="size-50 rounded-lg flex items-center justify-center bg-light-foreground/20">
            <CircleHelp size={50} className="text-light-foreground" />
          </div>
        ))}
      <div
        className={`${
          yourMessage
            ? "bg-primary text-background px-5 py-3 rounded-l-full rounded-tr-full"
            : "bg-light-foreground/10 py-3 px-5 text-foreground text-end rounded-tl-full rounded-r-full"
        } p-2 max-w-1/3 w-max wrap-break-word select-none active:opacity-50`}>
        {data.message}
      </div>
      <time
        dateTime={data.createdAt.toString()}
        className="text-sm text-light-foreground">
        {hours < 10 ? "0" + hours : hours}:
        {minutes < 10 ? "0" + minutes : minutes}
      </time>
      {openMenu && <OpenMenu message={data} />}
    </li>
  );
}
