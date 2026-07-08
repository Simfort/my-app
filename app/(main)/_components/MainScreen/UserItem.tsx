import UserImage from "@/components/UserImage";
import { Chat, MessageData } from "@/lib/types";
import { useRouter } from "next/navigation";

export default function UserItem({
  chat,
  idProfile,
  notification,
}: {
  chat: Chat;
  idProfile: string;
  notification: MessageData | null;
}) {
  const secondUser = chat.users.find((item) => item.id !== idProfile);
  const router = useRouter();
  return (
    <li className="w-full">
      <button
        onClick={() => router.push(`/chat/${chat.id}`)}
        className="flex w-full active:opacity-50 items-center justify-between">
        <div className="flex items-center relative gap-2">
          <UserImage
            alt={`${secondUser?.username} avatar`}
            className={`${secondUser?.image ? "" : "bg-light-foreground/20 p-2"}  rounded-full`}
            image={secondUser!.image}
            width={50}
            height={50}
          />
          <div
            role="status"
            aria-label={
              secondUser?.online ? "User is online" : "User is offline"
            }
            className={`${secondUser?.online ? "bg-green-400" : "bg-light-foreground"} absolute left-10 bottom-0 rounded-full size-3`}></div>
          <div className="flex flex-col pl-2  justify-center">
            <div className="flex items-center gap-2">
              <h3 className="text-start capitalize">{secondUser!.username}</h3>
              {notification && (
                <p
                  aria-live="polite"
                  className="bg-primary rounded-full p-2 text-background size-5 flex items-center justify-center text-[12px]">
                  1
                </p>
              )}
            </div>
            <p className="font-light self-start text-light-foreground text-sm">
              {chat.messages[chat.messages.length - 1]?.message.slice(0, 20) ||
                "Say ,Hi!"}
            </p>
          </div>
        </div>
        <p className="self-start text-light-foreground/50 ">Today</p>
      </button>
    </li>
  );
}
