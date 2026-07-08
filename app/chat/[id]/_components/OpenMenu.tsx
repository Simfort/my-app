"use client";
import { socket } from "@/lib/socket";
import { useMessages } from "@/lib/store/useMessages";
import { MessageData } from "@/lib/types";
import { Check, Copy, Pen, Trash } from "lucide-react";
import { useEffect, useState } from "react";

export default function OpenMenu({ message }: { message: MessageData }) {
  const { messages, setMessages } = useMessages();
  const [successCopy, setSuccessCopy] = useState(false);
  const handleCopy = () => {
    if (!navigator?.clipboard) {
      setSuccessCopy(false);
      console.warn("Your browse dont support Clipboard API.");
    } else {
      navigator.clipboard.writeText(message.message);
      setSuccessCopy(true);
    }
  };
  const handleDelete = () => {
    if (message.id) {
      socket.emit("deleteMessage", message);

      const deletedMessageIndex = messages.findIndex(
        (item) => item.id === message.id,
      );
      const newMessages = [
        ...messages.slice(0, deletedMessageIndex),
        ...messages.slice(deletedMessageIndex + 1),
      ];
      setMessages(newMessages);
    }
  };
  useEffect(() => {
    let timeout: NodeJS.Timeout;
    if (successCopy) {
      timeout = setTimeout(() => {
        setSuccessCopy(false);
      }, 500);
    }
    return () => clearTimeout(timeout);
  }, [successCopy]);
  return (
    <menu
      role="dialog"
      aria-modal
      className="shadow-sm  absolute bg-background -top-30 p-4 rounded-lg">
      <div className="flex flex-col items-start gap-2">
        <button
          onClick={handleDelete}
          className="flex items-center gap-2 text-red-500">
          <Trash />
          Delete
        </button>
        <button
          onClick={handleCopy}
          className={`flex active:opacity-50 ${successCopy ? "text-green-500" : "text-accent"}  items-center gap-2 `}>
          {successCopy ? <Check /> : <Copy />}
          Copy
        </button>
        <button className="flex items-center gap-2 text-accent">
          <Pen />
          Change
        </button>
      </div>
    </menu>
  );
}
