import { notFound } from "next/navigation";
import TransitionPlayer from "../components/TransitionPlayer";

type TransitionSearchParams = {
  clip?: string | string[];
  character?: string | string[];
  returnTo?: string | string[];
};

const transitionClips = {
  evolution: {
    src: "/videos/evolution-background.mp4",
    label: "キャラクターの進化",
  },
  "mint-hatch": {
    src: "/videos/mint-hatch.mp4",
    label: "キャラクターの孵化",
  },
  "orange-hatch": {
    src: "/videos/orange-hatch.mp4",
    label: "キャラクターの孵化",
  },
} as const;

function getCharacterSrc(value: string | string[] | undefined): string | null {
  if (
    typeof value !== "string"
    || !value.startsWith("/characters/")
    || value.includes("..")
    || value.includes("\\")
  ) {
    return null;
  }
  return value;
}

function getReturnPath(value: string | string[] | undefined): string | null {
  if (typeof value !== "string" || !value.startsWith("/") || value.startsWith("//")) return null;
  try {
    const url = new URL(value, "https://ai-gocchi.invalid");
    if (url.origin !== "https://ai-gocchi.invalid") return null;
    return `${url.pathname}${url.search}${url.hash}`;
  } catch {
    return null;
  }
}

function isTransitionClip(value: string): value is keyof typeof transitionClips {
  return Object.hasOwn(transitionClips, value);
}

export default async function TransitionPage({
  searchParams,
}: {
  searchParams: Promise<TransitionSearchParams>;
}) {
  const params = await searchParams;
  if (typeof params.clip !== "string" || !isTransitionClip(params.clip)) {
    notFound();
  }
  const clip = transitionClips[params.clip];

  return (
    <TransitionPlayer
      videoSrc={clip.src}
      characterSrc={getCharacterSrc(params.character)}
      returnTo={getReturnPath(params.returnTo)}
      label={clip.label}
    />
  );
}
