import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "AIごっち",
    short_name: "AIごっち",
    description: "あなただけのAIキャラクターを育てるゲーム",
    start_url: "/",
    display: "standalone",
    background_color: "#fff7f0",
    theme_color: "#e87355",
    icons: [
      {
        src: "/icons/gocchi-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icons/gocchi-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icons/gocchi-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
