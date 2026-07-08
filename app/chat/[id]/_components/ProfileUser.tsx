import UserImage from "@/components/UserImage";
import { deleteChat } from "@/lib/actions/deleteChat";
import { useChat } from "@/lib/store/useChat";
import { useProfile } from "@/lib/store/useProfile";
import { useMutation } from "@tanstack/react-query";
import { MessageCircleWarning } from "lucide-react";
import { useRouter } from "next/navigation";

export default function ProfileUser() {
  const { chat } = useChat();
  const { profile } = useProfile();
  const { mutateAsync } = useMutation({
    mutationFn: deleteChat,
    onSuccess(data) {
      console.log(data);
    },
  });
  const router = useRouter();
  const secondUser = chat?.users.find((user) => user.id !== profile?.id);

  return (
    <div className="flex flex-col w-full h-full   items-center justify-center p-5">
      <div className="w-full h-full p-2 rounded-2xl flex-col flex items-center justify-center">
        <h2>Profile</h2>
        <UserImage
          className="size-20"
          image={secondUser?.image}
          alt={`${secondUser?.username} avatar`}
        />
        <h2 className=" text-2xl  capitalize">{secondUser?.username}</h2>
        <p className="text-primary">{secondUser?.email}</p>
        <div className="flex w-full gap-2  justify-between mt-5 ">
          <p className="text-sm bg-accent/20 relative flex text-center justify-center pt-4 pb-2 items-start border-accent border  rounded-lg w-full">
            <span className="rounded-full px-5 text-sm absolute -top-2 bg-primary text-background">
              All messages:
            </span>
            {chat?.messages.length}
          </p>
          <p className="text-sm bg-accent/20 relative flex justify-center pt-4 pb-2 items-start border-accent border rounded-lg w-full">
            <span className="rounded-full px-5 text-sm absolute -top-2 bg-primary  text-background">
              Users length
            </span>
            {chat?.users.length}
          </p>
        </div>

        <div className="p-5 justify-center mt-auto flex items-start gap-2 text-light-foreground/50">
          <MessageCircleWarning />
          <p id="if-deleted">
            If you press button deleted chat,but you can add again.
          </p>
        </div>
        <button
          aria-describedby="if-deleted"
          onClick={async () => {
            if (chat?.id) await mutateAsync(chat?.id);

            router.push("/");
          }}
          className="w-full p-2 text-center bg-red-500 text-background  rounded-lg text-sm">
          Delete Chat
        </button>
      </div>
    </div>
  );
}
