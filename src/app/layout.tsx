import type { Metadata, Viewport } from "next";
import "./styles.css";

export const metadata: Metadata = {
  title: "AIごっち",
  description: "あなただけのAIキャラクターを育てるゲーム",
  applicationName: "AIごっち",
  appleWebApp: {
    capable: true,
    title: "AIごっち",
    statusBarStyle: "default",
  },
  icons: {
    icon: [
      { url: "/icons/gocchi-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icons/gocchi-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: "/icons/gocchi-180.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#e87355",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="ja"><body>{children}</body></html>;
}
