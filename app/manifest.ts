import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Blurry",
    short_name: "Blurry",
    description: "Web Chat Blurry",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "rgba(93, 0, 255, 0.807)",
    icons: [
      {
        src: "/logo.svg",
        sizes: "192x192",
        type: "image/svg",
      },
      {
        src: "/logo.svg",
        sizes: "512x512",
        type: "image/svg",
      },
    ],
  };
}
