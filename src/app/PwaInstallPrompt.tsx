"use client";

import { useEffect, useState } from "react";

type InstallPromptEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed"; platform: string }>;
};

export default function PwaInstallPrompt() {
  const [installPrompt, setInstallPrompt] = useState<InstallPromptEvent | null>(null);
  const [isInstalled, setIsInstalled] = useState(false);
  const [showInstructions, setShowInstructions] = useState(false);

  useEffect(() => {
    const displayMode = window.matchMedia("(display-mode: standalone)");
    setIsInstalled(displayMode.matches);

    const handleInstallAvailable = (event: Event) => {
      event.preventDefault();
      setInstallPrompt(event as InstallPromptEvent);
    };
    const handleInstalled = () => setIsInstalled(true);

    window.addEventListener("beforeinstallprompt", handleInstallAvailable);
    window.addEventListener("appinstalled", handleInstalled);
    return () => {
      window.removeEventListener("beforeinstallprompt", handleInstallAvailable);
      window.removeEventListener("appinstalled", handleInstalled);
    };
  }, []);

  async function installApp() {
    if (!installPrompt) {
      setShowInstructions((visible) => !visible);
      return;
    }

    const prompt = installPrompt;
    setInstallPrompt(null);
    try {
      await prompt.prompt();
      const { outcome } = await prompt.userChoice;
      if (outcome === "accepted") setIsInstalled(true);
      else setShowInstructions(true);
    } catch (error) {
      console.error("PWA install prompt failed", error);
      setShowInstructions(true);
    }
  }

  if (isInstalled) return null;

  return (
    <aside className="pwa-install">
      {showInstructions && (
        <p id="pwa-install-instructions" className="pwa-install-instructions">
          iPhoneはSafariの共有ボタンから「ホーム画面に追加」、AndroidはChromeのメニューから
          「アプリをインストール」または「ホーム画面に追加」を選んでください。
        </p>
      )}
      <button
        className="pwa-install-button"
        type="button"
        onClick={() => void installApp()}
        aria-expanded={showInstructions}
        aria-controls={showInstructions ? "pwa-install-instructions" : undefined}
      >
        {showInstructions ? "閉じる" : "ホーム画面に追加"}
      </button>
    </aside>
  );
}
