"use client";

import { useDebouncedValue } from "@/lib/hooks/useDebouncedValue";
import { socket } from "@/lib/socket";
import { useChat } from "@/lib/store/useChat";
import { useMessages } from "@/lib/store/useMessages";
import { useProfile } from "@/lib/store/useProfile";
import { MessageData } from "@/lib/types";
import { File, Send, Smile, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

export default function SendMessage() {
  const { profile } = useProfile();
  const { chat } = useChat();
  const filePickerRef = useRef<HTMLInputElement | null>(null);
  const [message, setMessage] = useState("");
  const debouncedMessage = useDebouncedValue(message, 300);
  const { addMessage } = useMessages();
  const [image, setImage] = useState<ArrayBuffer | null>(null);
  const [urlImage, setUrlImage] = useState("");
  //@ts-expect-error Socket type
  useEffect(() => {
    socket.on("message", (data: MessageData) => {
      console.log(data);
      addMessage(data);
      scrollTo(0, window.innerHeight);
    });
    return () => socket.off("message");
  }, []);

  const handleMessage = () => {
    if (debouncedMessage && profile?.id && chat) {
      const secondUser = chat.users.find((item) => item.id !== profile.id);
      if (!secondUser) return;

      const message: MessageData = {
        id: crypto.randomUUID(),
        fromId: profile.id,
        toId: secondUser.id,
        chatId: chat.id,
        message: debouncedMessage,
        createdAt: new Date(),
        image: image || undefined,
      };
      socket.emit("message", message);

      addMessage({ ...message, image: urlImage || undefined });
      setMessage("");
      scrollTo(0, window.innerHeight);
    }
  };
  const handlePickFile = () => {
    if (filePickerRef.current) filePickerRef.current.value = "";
    if (!filePickerRef.current) return;
    const filePicker = filePickerRef.current;
    filePicker.click();
  };
  const handleChangeFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.length) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onload = () => {
        const blob = new Blob([reader.result as ArrayBuffer], {
          type: "image/png",
        });
        setUrlImage(URL.createObjectURL(blob));
        setImage(reader.result as ArrayBuffer);
      };
      reader.onerror = () => {
        console.error(reader.error);
      };
      reader.readAsArrayBuffer(file);
    }
  };
  return (
    <div className="bg-background flex-col flex justify-center p-5 fixed bottom-0 left-0 w-full">
      {urlImage && (
        <div
          aria-expanded={urlImage ? true : false}
          className="bg-secondary w-30 p-2 relative rounded-lg">
          <button
            aria-label="Delete picked image"
            onClick={() => {
              URL.revokeObjectURL(urlImage);
              setUrlImage("");
              setImage(null);
              if (filePickerRef.current) filePickerRef.current.value = "";
            }}
            className="bg-background absolute right-0 -top-2 rounded-full p-2">
            <X size={20} />
          </button>
          <Image
            width={100}
            height={100}
            src={urlImage}
            alt={"Image message"}
          />{" "}
        </div>
      )}
      <div className="bg-secondary flex px-5 py-3 gap-5 rounded-2xl">
        <button
          aria-label="Pick file"
          onClick={handlePickFile}
          className="bg-accent  text-background p-2 rounded-full">
          <File />
          <input
            onChange={handleChangeFile}
            type="file"
            ref={filePickerRef}
            hidden
          />
        </button>
        <input
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="w-full outline-0"
          type="text"
          name="message"
          placeholder="Message..."
        />
        <button aria-label="Stickers">
          <Smile className="text-light-foreground/50" />
        </button>{" "}
        <button aria-label="Send message" onClick={handleMessage}>
          <Send className="text-accent" />
        </button>
      </div>
    </div>
  );
}
