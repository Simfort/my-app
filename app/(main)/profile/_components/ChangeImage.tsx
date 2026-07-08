"use client";
import UserImage from "@/components/UserImage";

import { Pen } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export default function ChangeImage({
  image,
  setImage,
}: {
  image?: string;
  setImage: (arg: File) => void;
}) {
  const [imageUrl, setImageUrl] = useState("");
  const pickFileRef = useRef<HTMLInputElement | null>(null);
  const handleClick = () => {
    if (pickFileRef.current) {
      URL.revokeObjectURL(imageUrl);
      pickFileRef.current.value = "";
      pickFileRef.current.click();
    }
  };
  const handleChange = (ev: React.ChangeEvent<HTMLInputElement>) => {
    const files = ev.target.files;
    if (files) {
      const file = files[0];
      setImage(file);
      const url = URL.createObjectURL(file);
      setImageUrl(url);
    }
  };
  return (
    <div className="relative">
      <button
        aria-label="Change avatar"
        onClick={handleClick}
        type="button"
        className="rounded-full right-0  bg-background p-1 shadow-sm -top-2 absolute">
        <Pen size={20} />
        <input
          accept="image/png"
          onChange={handleChange}
          ref={pickFileRef}
          type="file"
          hidden
        />
      </button>
      <UserImage
        alt={`Your avatar`}
        image={imageUrl || image}
        className="size-20 rounded-full"
      />
    </div>
  );
}
