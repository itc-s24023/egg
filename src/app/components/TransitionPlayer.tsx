"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";

export default function TransitionPlayer({
  videoSrc,
  characterSrc,
  returnTo,
  label,
}: {
  videoSrc: string;
  characterSrc: string | null;
  returnTo: string | null;
  label: string;
}) {
  const router = useRouter();
  const [canStartPlayback, setCanStartPlayback] = useState(false);
  const returning = useRef(false);
  const fallbackTimeout = useRef<number | null>(null);

  useEffect(() => {
    setCanStartPlayback(true);
    return () => {
      if (fallbackTimeout.current !== null) window.clearTimeout(fallbackTimeout.current);
    };
  }, []);

  function returnToPreviousPage() {
    if (returning.current) return;
    returning.current = true;
    if (!returnTo) {
      router.replace("/");
      return;
    }

    router.back();
    fallbackTimeout.current = window.setTimeout(() => {
      if (window.location.pathname === "/transition") router.replace(returnTo);
    }, 1200);
  }

  return (
    <main className="transition-screen" aria-label={label}>
      <video
        className="transition-video"
        src={canStartPlayback ? videoSrc : undefined}
        autoPlay
        muted
        playsInline
        preload="auto"
        aria-hidden="true"
        onEnded={returnToPreviousPage}
        onError={returnToPreviousPage}
      />
      {characterSrc && (
        <img className="transition-character" src={characterSrc} alt="変身後のキャラクター" />
      )}
    </main>
  );
}
