import { UserIcon } from "lucide-react";

import type { ImageProps } from "next/image";

export default function UserImage({
  image,
  alt,
  ...props
}: {
  image?: string;
  alt?: string;
} & Omit<ImageProps, "src" | "alt">) {
  if (!image) {
    return (
      <UserIcon
        className={`bg-light-foreground/20 p-2 rounded-full ${props.className}`}
        size={50}
      />
    );
  }
  return <img src={image} alt={alt} {...props} />;
}
