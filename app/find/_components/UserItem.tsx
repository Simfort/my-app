"use client";
import UserImage from "@/components/UserImage";
import { addChat } from "@/lib/actions/addChat";
import { useProfile } from "@/lib/store/useProfile";
import { useUsers } from "@/lib/store/useUsers";
import { User } from "@/lib/types";
import { useMutation } from "@tanstack/react-query";
import { Plus } from "lucide-react";

export default function UserItem({ user }: { user: User }) {
  const { profile, status } = useProfile();
  const { refetch } = useUsers();
  const mutate = useMutation({
    mutationFn: addChat,
    onSuccess(data) {
      console.log(data, "Success created");
    },
    onError: (error) => {
      console.error("Erro creating chat:", error.message);
    },
  });
  const handleAdd = async () => {
    if (status === "auth") {
      await mutate.mutateAsync([{ id: profile!.id }, { id: user.id }]);
      refetch();
    }
  };
  return (
    <li className="flex items-center justify-between">
      <div className="flex items-center gap-2">
        <UserImage
          className="bg-light-foreground/20 p-2 rounded-full"
          image={user.image}
          alt={`${user.username} avatar`}
          width={50}
          height={50}
        />
        <div className="flex flex-col  justify-center">
          <h3 className="text-xl capitalize">
            {" "}
            {user.username.length <= 20
              ? user.username
              : user.username.slice(0, 20) + "..."}
          </h3>
          <p className="font-light text-light-foreground text-sm">
            {user.email.length <= 20
              ? user.email
              : user.email.slice(0, 20) + "..."}
          </p>
        </div>
      </div>
      <div className="flex flex-col items-center gap-2">
        {" "}
        <p className="self-start text-light-foreground/50 ">Today</p>
        <button
          aria-label="Add user"
          onClick={handleAdd}
          className="bg-primary size-7 active:opacity-50 aspect-square flex items-center justify-center rounded-full  text-background shrink-0">
          <Plus size={20} />
        </button>
      </div>
    </li>
  );
}
