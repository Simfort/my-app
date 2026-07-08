import { useProfile } from "@/lib/store/useProfile";
import UserItem from "./UserItem";
import ChatsContainerSkeleton from "./Skeletons/ChatContainerSkeleton";
import { useNotifications } from "@/lib/store/useNotifications";
import { useChats } from "@/lib/store/useChats";

export default function ChatContainer() {
  const { status, profile } = useProfile();
  const { chats } = useChats();
  const { notification } = useNotifications();
  if (status === "loading") return <ChatsContainerSkeleton />;

  return (
    <section className="py-5">
      <h3>Messages</h3>
      <ul className="flex mt-5 flex-col gap-5">
        {" "}
        {chats?.map((chat) => (
          <UserItem
            notification={
              notification?.chatId === chat.id ? notification : null
            }
            key={chat.id}
            idProfile={profile!.id}
            chat={chat}
          />
        ))}
      </ul>
    </section>
  );
}
