import type { AppStage } from "@/types";
import { motion } from "motion/react";

const FLOWERS = ["🌸", "🌺", "🌷", "🌼", "✿"];
const HEARTS = ["❤️", "💕", "💖", "💗", "🩷"];
const STARS = ["✨", "⭐", "💫", "🌟"];

interface FloatingItem {
  id: number;
  emoji: string;
  x: number;
  duration: number;
  delay: number;
  size: number;
  xDrift: number;
}

interface Props {
  stage: AppStage;
}

// Module-level stable position tables — one row per stage, deterministic values
const STAGE_ITEMS: Record<AppStage, FloatingItem[]> = (() => {
  // Deterministic seed table: x, duration, delay, size, xDrift
  const seed: [number, number, number, number, number][] = [
    [4, 12, 0.0, 28, -55],
    [11, 16, 1.2, 18, 40],
    [19, 10, 3.5, 22, -70],
    [27, 14, 0.7, 30, 60],
    [34, 18, 2.1, 16, -40],
    [42, 11, 4.0, 26, 80],
    [51, 15, 1.5, 20, -65],
    [59, 13, 2.8, 32, 50],
    [66, 17, 0.3, 14, -30],
    [74, 10, 3.2, 24, 70],
    [82, 16, 1.8, 18, -50],
    [89, 12, 0.9, 28, 45],
    [7, 14, 5.0, 22, -60],
    [23, 11, 2.4, 30, 35],
    [37, 18, 4.5, 16, -80],
    [55, 13, 1.0, 26, 65],
    [70, 15, 3.8, 20, -45],
    [93, 10, 2.6, 32, 55],
  ];

  function build(emojis: string[]): FloatingItem[] {
    return seed.map(([x, duration, delay, size, xDrift], i) => ({
      id: i,
      emoji: emojis[i % emojis.length],
      x,
      duration,
      delay,
      size,
      xDrift,
    }));
  }

  return {
    admin: build([...HEARTS, ...STARS]),
    opening: build([...FLOWERS, ...FLOWERS, ...HEARTS]),
    question: build([...HEARTS, ...HEARTS, ...FLOWERS, ...STARS]),
    memories: build([...FLOWERS, ...HEARTS, ...STARS]),
    finale: build([...HEARTS, ...HEARTS, ...FLOWERS, ...FLOWERS, ...STARS]),
  };
})();

export function FloatingElements({ stage }: Props) {
  const items = STAGE_ITEMS[stage];

  return (
    <div className="fixed inset-0 pointer-events-none z-10 overflow-hidden">
      {items.map((item) => (
        <motion.div
          key={`${stage}-${item.id}`}
          className="absolute"
          style={{
            left: `${item.x}%`,
            bottom: "-10%",
            fontSize: `${item.size}px`,
            filter: "drop-shadow(0 0 8px rgba(255,150,180,0.6))",
          }}
          initial={{ y: 0, opacity: 0, x: 0, rotate: 0 }}
          animate={{
            y: [
              0,
              -(window.innerHeight * 0.35),
              -(window.innerHeight * 0.7),
              -(window.innerHeight * 1.1),
            ],
            x: [0, item.xDrift * 0.3, item.xDrift * 0.7, item.xDrift],
            opacity: [0, 0.8, 0.6, 0],
            rotate: [0, 15, -10, 20],
          }}
          transition={{
            duration: item.duration,
            delay: item.delay,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        >
          {item.emoji}
        </motion.div>
      ))}
    </div>
  );
}
