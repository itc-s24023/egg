import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import type { Character } from "../types";
import { getCharacterImage } from "@/src/lib/character-image";

type CharacterTransitionClip = "evolution" | "mint-hatch" | "orange-hatch";

type CharacterTransition = {
  id: number;
  clip: CharacterTransitionClip;
  previousImageSrc: string;
  previousStage: string;
};

type CharacterTransitionMedia = Pick<CharacterTransition, "clip">;

const hatchClipsByEggImage: Record<string, CharacterTransitionClip> = {
  "/characters/egg/ミント色たまご.png": "mint-hatch",
  "/characters/egg/オレンジ卵.png": "orange-hatch",
};

export default function CharacterSummary({
  character,
  isVisible,
}: {
  character: Character;
  isVisible: boolean;
}) {
  const image = getCharacterImage(
    character.name,
    character.growthStage,
    character.status,
    character.personalityType,
  );
  const router = useRouter();
  const [transitionQueue, setTransitionQueue] = useState<CharacterTransition[]>([]);
  const nextTransitionId = useRef(0);
  const previousStage = useRef(character.growthStage);
  const previousImageSrc = useRef(image.src);
  const previousEggImage = useRef(character.growthStage === "たまご" ? image.src : null);

  useEffect(() => {
    const fromStage = previousStage.current;
    const toStage = character.growthStage;

    if (fromStage !== toStage) {
      let nextTransition: CharacterTransitionMedia | null = null;
      if (fromStage === "たまご" && toStage === "こども" && previousEggImage.current) {
        const clip = hatchClipsByEggImage[previousEggImage.current];
        if (clip) nextTransition = { clip };
      } else if (fromStage === "こども" && toStage === "せいちょう") {
        nextTransition = { clip: "evolution" };
      }

      if (nextTransition) {
        const transition = nextTransition;
        const id = nextTransitionId.current + 1;
        nextTransitionId.current = id;
        setTransitionQueue((queue) => [...queue, {
          ...transition,
          id,
          previousImageSrc: previousImageSrc.current,
          previousStage: fromStage,
        }]);
      }
      if (toStage === "たまご") setTransitionQueue([]);
    }

    previousStage.current = toStage;
    previousImageSrc.current = image.src;
    previousEggImage.current = toStage === "たまご" ? image.src : null;
  }, [character.growthStage, image.src]);

  const activeTransition = isVisible ? transitionQueue[0] : null;
  useEffect(() => {
    if (!activeTransition) return;

    const transition = activeTransition;
    const timeoutId = window.setTimeout(() => {
      const returnTo = `${window.location.pathname}${window.location.search}${window.location.hash}`;
      const params = new URLSearchParams({ returnTo, clip: transition.clip });
      if (transition.clip === "evolution") params.set("character", image.src);
      setTransitionQueue((queue) => queue[0]?.id === transition.id ? queue.slice(1) : queue);
      router.push(`/transition?${params.toString()}`);
    }, 1800);
    return () => window.clearTimeout(timeoutId);
  }, [activeTransition?.id, activeTransition?.clip, image.src, router]);

  const displayedStage = activeTransition
    ? activeTransition.previousStage
    : character.growthStage;

  return (
    <section className="pet card">
      <div className="pet-visual">
        {activeTransition && (
          <p className="pet-transition-notice" role="status" aria-live="polite">
            もうすぐ姿が変わるよ！
          </p>
        )}
        {activeTransition ? (
          <img
            className="pet-face"
            src={activeTransition.previousImageSrc}
            alt={`${character.name}の${displayedStage}の姿`}
          />
        ) : (
          <img
            className="pet-face"
            src={image.src}
            alt={`${character.name}の${displayedStage}の姿`}
          />
        )}
      </div>
      <div>
        <span className="badge">{displayedStage}</span>
        <h2>こんにちは！</h2>
        <p>性格タイプ: {displayedStage === "たまご" ? "？" : character.personalityType ?? image.personalityType}</p>
        <p>
          経験値 {displayedStage === "せいちょう" ? 300 : character.experience} /
          {displayedStage === "たまご" ? 150 : 300}
        </p>
      </div>
    </section>
  );
}
