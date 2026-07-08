"use client";
import { User } from "@/lib/types";
import InputProfile from "./InputProfile";
import { use, useActionState, useEffect, useState } from "react";
import ChangeImage from "./ChangeImage";
import { putUser } from "@/lib/actions/putUser";
import { useRouter } from "next/navigation";
import { Loader } from "lucide-react";

export default function ProfileForm({
  profilePromise,
}: {
  profilePromise: Promise<{ data?: User; error?: string }>;
}) {
  const router = useRouter();
  const profile = use(profilePromise);
  const [image, setImage] = useState<File | null>(null);
  const [state, action, isPending] = useActionState(putUser, {
    data: {
      username: profile.data?.username || "",
      email: profile.data?.email || "",
      image: profile.data?.image || "",
    },
  });

  const messagesLength = profile.data?.chats?.reduce(
    (prevChat, currentChat) => prevChat + currentChat.messages.length,
    0,
  );
  useEffect(() => {
    if (!profile.data?.id) {
      router.push("/signup");
    }
  }, [profile.data?.id]);
  if (profile.data?.id)
    return (
      <form
        action={(fd) => {
          if (image) fd.set("image", image);
          action(fd);
        }}
        className="flex flex-col items-center gap-3 mt-5">
        <ChangeImage image={profile.data!.image} setImage={setImage} />{" "}
        <h2> General Information</h2>
        <div className="flex gap-2 items-center">
          <InputProfile
            title="Username"
            type="username"
            placeholder="Maria Snejana"
            className="w-full"
            defaultValue={profile.data?.username}
          />
          <InputProfile
            title="Email"
            type="email"
            placeholder="sobacjka@lemon.com"
            className="w-full"
            defaultValue={profile.data?.email}
          />
        </div>
        <h2>Stats</h2>
        <div className=" justify-between w-full flex gap-5 items-center">
          <p className="text-sm bg-accent/20 border-accent border p-2 rounded-lg w-full">
            <span className="text-accent/50">Chats:</span>
            {profile.data?.chats?.length}
          </p>
          <p className="text-sm bg-accent/20 border-accent border p-2 rounded-lg w-full">
            <span className="text-accent/50">All messages:</span>
            {messagesLength}
          </p>
        </div>
        <button
          disabled={isPending}
          className={`disabled:bg-accent bg-primary flex items-center justify-center p-2 w-full text-background rounded-lg`}>
          {isPending ? <Loader className="animate-spin" /> : "Save"}
        </button>
      </form>
    );
}
