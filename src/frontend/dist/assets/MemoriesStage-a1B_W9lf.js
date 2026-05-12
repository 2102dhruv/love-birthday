import { r as reactExports, j as jsxRuntimeExports, A as AnimatePresence, m as motion } from "./index-CtTa7k0i.js";
import { u as useMemories } from "./useBackend-DfRvJL0k.js";
const FALLBACK_MEMORIES = [
  {
    id: 1n,
    theme: "flower-garden",
    displayOrder: 1n,
    caption: 'The exact moment everything started feeling real. Our very first "us" photo.',
    assetKey: "memory-1.png"
  },
  {
    id: 2n,
    theme: "sunset-sky",
    displayOrder: 2n,
    caption: "Every sunset reminds me of the golden warmth you bring into my every day... 🌅"
  },
  {
    id: 3n,
    theme: "scrapbook",
    displayOrder: 3n,
    caption: "Our adventures, our laughter, our stories — pages I never want to stop writing... 📖"
  },
  {
    id: 4n,
    theme: "birthday-gift",
    displayOrder: 4n,
    caption: "Today the universe celebrates the day you were born, and I celebrate you forever... 🎁"
  },
  {
    id: 5n,
    theme: "lavender-fantasy",
    displayOrder: 5n,
    caption: "In my dreams, you are always there — my lavender sky, my purple starlight... ✨"
  },
  {
    id: 6n,
    theme: "romantic-finale",
    displayOrder: 6n,
    caption: "And here we are, writing the most beautiful chapter of all — us forever... ❤️"
  }
];
const THEME_CONFIG = {
  "flower-garden": {
    gradient: "radial-gradient(ellipse 140% 100% at 50% 10%, #ffb7d5 0%, #ffc9e0 25%, #ffe0ee 55%, #fff5f8 85%)",
    accentColor: "#c93575",
    glowColor: "rgba(255,100,160,0.55)",
    icon: "🌸",
    label: "Flower Garden",
    frameGradient: "linear-gradient(145deg, rgba(255,150,190,0.9), rgba(220,80,140,0.8))",
    floatingEmojis: ["🌸", "🌺", "🌷", "🌸", "🌹", "🌸", "🌷", "🌺"],
    captionGlow: "0 0 40px rgba(255,100,160,0.6), 0 0 80px rgba(255,150,190,0.3)",
    bgOrbs: [
      {
        id: "fg-orb-1",
        color: "rgba(255,150,200,0.35)",
        x: "10%",
        y: "20%",
        size: "400px"
      },
      {
        id: "fg-orb-2",
        color: "rgba(255,100,160,0.25)",
        x: "80%",
        y: "60%",
        size: "350px"
      },
      {
        id: "fg-orb-3",
        color: "rgba(220,80,140,0.2)",
        x: "50%",
        y: "80%",
        size: "500px"
      }
    ]
  },
  "sunset-sky": {
    gradient: "radial-gradient(ellipse 160% 80% at 50% 0%, #ffb85a 0%, #ffad6e 20%, #ff8ca0 50%, #ffcce0 80%, #fff5f0 100%)",
    accentColor: "#c04a10",
    glowColor: "rgba(255,140,60,0.55)",
    icon: "🌅",
    label: "Sunset Sky",
    frameGradient: "linear-gradient(145deg, rgba(255,180,80,0.9), rgba(220,80,60,0.85))",
    floatingEmojis: ["🦋", "☁️", "🦋", "✨", "🌤️", "🦋", "🌸", "✨"],
    captionGlow: "0 0 40px rgba(255,140,60,0.6), 0 0 80px rgba(255,100,80,0.3)",
    bgOrbs: [
      {
        id: "ss-orb-1",
        color: "rgba(255,180,80,0.35)",
        x: "20%",
        y: "15%",
        size: "450px"
      },
      {
        id: "ss-orb-2",
        color: "rgba(255,100,80,0.25)",
        x: "75%",
        y: "40%",
        size: "380px"
      },
      {
        id: "ss-orb-3",
        color: "rgba(255,150,120,0.2)",
        x: "40%",
        y: "70%",
        size: "400px"
      }
    ]
  },
  scrapbook: {
    gradient: "radial-gradient(ellipse 120% 90% at 30% 30%, #e8d5c4 0%, #f5e8d8 30%, #faf2e8 65%, #fffaf5 100%)",
    accentColor: "#8b5a2b",
    glowColor: "rgba(180,120,60,0.45)",
    icon: "📖",
    label: "Scrapbook Memories",
    frameGradient: "linear-gradient(145deg, rgba(210,170,120,0.9), rgba(160,100,60,0.85))",
    floatingEmojis: ["📷", "💌", "🎞️", "🖼️", "📝", "🌸", "💕", "✨"],
    captionGlow: "0 0 40px rgba(180,120,60,0.5), 0 0 80px rgba(210,160,100,0.3)",
    bgOrbs: [
      {
        id: "sb-orb-1",
        color: "rgba(200,160,100,0.3)",
        x: "15%",
        y: "25%",
        size: "380px"
      },
      {
        id: "sb-orb-2",
        color: "rgba(180,130,80,0.2)",
        x: "80%",
        y: "55%",
        size: "420px"
      },
      {
        id: "sb-orb-3",
        color: "rgba(220,180,130,0.25)",
        x: "45%",
        y: "75%",
        size: "350px"
      }
    ]
  },
  "birthday-gift": {
    gradient: "radial-gradient(ellipse 150% 90% at 60% 20%, #ffd580 0%, #ffb860 25%, #ffb7c5 55%, #fff0f8 85%)",
    accentColor: "#9a5800",
    glowColor: "rgba(255,200,80,0.6)",
    icon: "🎁",
    label: "Birthday Surprise",
    frameGradient: "linear-gradient(145deg, rgba(255,220,100,0.95), rgba(200,140,20,0.9))",
    floatingEmojis: ["✨", "🎊", "✨", "🎉", "⭐", "✨", "🎁", "💫"],
    captionGlow: "0 0 40px rgba(255,200,80,0.7), 0 0 80px rgba(255,170,30,0.4)",
    bgOrbs: [
      {
        id: "bg-orb-1",
        color: "rgba(255,210,80,0.4)",
        x: "25%",
        y: "20%",
        size: "450px"
      },
      {
        id: "bg-orb-2",
        color: "rgba(255,160,60,0.3)",
        x: "70%",
        y: "50%",
        size: "400px"
      },
      {
        id: "bg-orb-3",
        color: "rgba(255,190,100,0.25)",
        x: "50%",
        y: "80%",
        size: "380px"
      }
    ]
  },
  "lavender-fantasy": {
    gradient: "radial-gradient(ellipse 130% 100% at 50% 15%, #b89ade 0%, #c8aaee 25%, #ddc8f8 55%, #f5eeff 85%)",
    accentColor: "#6020a0",
    glowColor: "rgba(160,100,230,0.6)",
    icon: "✨",
    label: "Lavender Dream",
    frameGradient: "linear-gradient(145deg, rgba(180,140,240,0.9), rgba(120,60,200,0.85))",
    floatingEmojis: ["✨", "💫", "⭐", "🌟", "✨", "💫", "🌙", "⭐"],
    captionGlow: "0 0 40px rgba(180,120,255,0.65), 0 0 80px rgba(140,80,230,0.35)",
    bgOrbs: [
      {
        id: "lf-orb-1",
        color: "rgba(180,120,240,0.35)",
        x: "15%",
        y: "20%",
        size: "420px"
      },
      {
        id: "lf-orb-2",
        color: "rgba(140,80,220,0.3)",
        x: "80%",
        y: "45%",
        size: "460px"
      },
      {
        id: "lf-orb-3",
        color: "rgba(200,160,250,0.25)",
        x: "45%",
        y: "75%",
        size: "400px"
      }
    ]
  },
  "romantic-finale": {
    gradient: "radial-gradient(ellipse 160% 120% at 50% 5%, #ff85b0 0%, #ffaac8 22%, #ffc8d8 45%, #ffdde8 65%, #fff5f8 100%)",
    accentColor: "#a01848",
    glowColor: "rgba(255,80,130,0.65)",
    icon: "❤️",
    label: "Our Beautiful Story",
    frameGradient: "linear-gradient(145deg, rgba(255,100,150,0.95), rgba(180,30,80,0.9))",
    floatingEmojis: ["❤️", "💕", "🌹", "💗", "🌸", "❤️", "💖", "🌸"],
    captionGlow: "0 0 50px rgba(255,80,130,0.7), 0 0 100px rgba(220,40,100,0.4)",
    bgOrbs: [
      {
        id: "rf-orb-1",
        color: "rgba(255,80,130,0.4)",
        x: "10%",
        y: "15%",
        size: "480px"
      },
      {
        id: "rf-orb-2",
        color: "rgba(220,40,100,0.3)",
        x: "80%",
        y: "40%",
        size: "440px"
      },
      {
        id: "rf-orb-3",
        color: "rgba(255,150,180,0.25)",
        x: "50%",
        y: "75%",
        size: "500px"
      }
    ]
  }
};
const THEME_EMOJI_ITEMS = {
  "flower-garden": [
    { id: "fg1", emoji: "🌸", x: 8, y: 15, size: 52, delay: 0, dur: 6 },
    { id: "fg2", emoji: "🌺", x: 82, y: 10, size: 44, delay: 0.4, dur: 7 },
    { id: "fg3", emoji: "🌷", x: 25, y: 75, size: 60, delay: 0.8, dur: 5.5 },
    { id: "fg4", emoji: "🌸", x: 70, y: 70, size: 38, delay: 1.2, dur: 6.5 },
    { id: "fg5", emoji: "🌹", x: 50, y: 5, size: 48, delay: 0.2, dur: 7.5 },
    { id: "fg6", emoji: "🌸", x: 90, y: 50, size: 36, delay: 1.6, dur: 5 },
    { id: "fg7", emoji: "🌷", x: 5, y: 60, size: 42, delay: 2, dur: 8 },
    { id: "fg8", emoji: "🌺", x: 60, y: 85, size: 56, delay: 0.6, dur: 6 }
  ],
  "sunset-sky": [
    { id: "ss1", emoji: "🦋", x: 12, y: 20, size: 40, delay: 0, dur: 8 },
    { id: "ss2", emoji: "☁️", x: 75, y: 8, size: 64, delay: 0.5, dur: 12 },
    { id: "ss3", emoji: "🦋", x: 85, y: 55, size: 36, delay: 1, dur: 7 },
    { id: "ss4", emoji: "✨", x: 30, y: 12, size: 32, delay: 0.3, dur: 4 },
    { id: "ss5", emoji: "☁️", x: 20, y: 5, size: 56, delay: 2, dur: 14 },
    { id: "ss6", emoji: "🦋", x: 60, y: 75, size: 44, delay: 1.5, dur: 9 },
    { id: "ss7", emoji: "✨", x: 90, y: 30, size: 28, delay: 0.7, dur: 3.5 },
    { id: "ss8", emoji: "🌤️", x: 50, y: 90, size: 48, delay: 0, dur: 10 }
  ],
  scrapbook: [
    { id: "sb1", emoji: "📷", x: 10, y: 18, size: 44, delay: 0, dur: 7 },
    { id: "sb2", emoji: "💌", x: 80, y: 12, size: 40, delay: 0.6, dur: 6 },
    { id: "sb3", emoji: "🎞️", x: 88, y: 65, size: 36, delay: 1.2, dur: 8 },
    { id: "sb4", emoji: "🖼️", x: 18, y: 70, size: 48, delay: 0.4, dur: 7.5 },
    { id: "sb5", emoji: "📝", x: 50, y: 8, size: 38, delay: 1, dur: 6.5 },
    { id: "sb6", emoji: "🌸", x: 65, y: 82, size: 34, delay: 1.8, dur: 5.5 },
    { id: "sb7", emoji: "💕", x: 35, y: 88, size: 40, delay: 0.2, dur: 6 },
    { id: "sb8", emoji: "✨", x: 92, y: 35, size: 30, delay: 2.2, dur: 4 }
  ],
  "birthday-gift": [
    { id: "bg1", emoji: "✨", x: 8, y: 10, size: 36, delay: 0, dur: 3.5 },
    { id: "bg2", emoji: "🎊", x: 85, y: 15, size: 52, delay: 0.4, dur: 6 },
    { id: "bg3", emoji: "✨", x: 20, y: 80, size: 28, delay: 0.8, dur: 4 },
    { id: "bg4", emoji: "🎉", x: 75, y: 70, size: 56, delay: 1.2, dur: 7 },
    { id: "bg5", emoji: "⭐", x: 50, y: 5, size: 44, delay: 0.2, dur: 5 },
    { id: "bg6", emoji: "✨", x: 92, y: 48, size: 32, delay: 1.6, dur: 3 },
    { id: "bg7", emoji: "💫", x: 5, y: 50, size: 40, delay: 2, dur: 5.5 },
    { id: "bg8", emoji: "🎁", x: 60, y: 88, size: 48, delay: 0.6, dur: 8 }
  ],
  "lavender-fantasy": [
    { id: "lf1", emoji: "✨", x: 10, y: 12, size: 32, delay: 0, dur: 3.5 },
    { id: "lf2", emoji: "🌟", x: 82, y: 8, size: 48, delay: 0.5, dur: 5 },
    { id: "lf3", emoji: "💫", x: 25, y: 78, size: 44, delay: 1, dur: 6 },
    { id: "lf4", emoji: "⭐", x: 72, y: 72, size: 36, delay: 1.4, dur: 4.5 },
    { id: "lf5", emoji: "✨", x: 50, y: 5, size: 40, delay: 0.3, dur: 4 },
    { id: "lf6", emoji: "🌙", x: 90, y: 40, size: 52, delay: 1.8, dur: 7 },
    { id: "lf7", emoji: "💫", x: 5, y: 45, size: 38, delay: 0.7, dur: 5.5 },
    { id: "lf8", emoji: "⭐", x: 62, y: 90, size: 30, delay: 2.2, dur: 4 }
  ],
  "romantic-finale": [
    { id: "rf1", emoji: "❤️", x: 8, y: 10, size: 56, delay: 0, dur: 5 },
    { id: "rf2", emoji: "💕", x: 85, y: 8, size: 44, delay: 0.4, dur: 6 },
    { id: "rf3", emoji: "🌹", x: 20, y: 80, size: 52, delay: 0.8, dur: 7 },
    { id: "rf4", emoji: "💗", x: 78, y: 72, size: 40, delay: 1.2, dur: 5.5 },
    { id: "rf5", emoji: "🌸", x: 50, y: 5, size: 48, delay: 0.2, dur: 6.5 },
    { id: "rf6", emoji: "❤️", x: 92, y: 45, size: 36, delay: 1.6, dur: 4.5 },
    { id: "rf7", emoji: "💖", x: 5, y: 55, size: 60, delay: 2, dur: 8 },
    { id: "rf8", emoji: "🌸", x: 62, y: 88, size: 44, delay: 0.6, dur: 6 }
  ]
};
const bgVariants = {
  enter: { opacity: 0, scale: 1.08 },
  center: { opacity: 1, scale: 1 },
  exit: { opacity: 0, scale: 0.94, filter: "blur(12px)" }
};
const cardVariants = {
  enter: (dir) => ({
    opacity: 0,
    scale: 0.88,
    y: dir > 0 ? 40 : -40,
    filter: "blur(16px) saturate(0.6)",
    rotateX: dir > 0 ? 8 : -8
  }),
  center: {
    opacity: 1,
    scale: 1,
    y: 0,
    filter: "blur(0px) saturate(1)",
    rotateX: 0
  },
  exit: (dir) => ({
    opacity: 0,
    scale: 0.88,
    y: dir > 0 ? -40 : 40,
    filter: "blur(16px) saturate(0.4)",
    rotateX: dir > 0 ? -8 : 8
  })
};
function MemoriesStage({ onComplete }) {
  const { data: backendMemories } = useMemories();
  const memories = backendMemories && backendMemories.length > 0 ? backendMemories : FALLBACK_MEMORIES;
  const sorted = [...memories].sort(
    (a, b) => Number(a.displayOrder) - Number(b.displayOrder)
  );
  const [current, setCurrent] = reactExports.useState(0);
  const [direction, setDirection] = reactExports.useState(1);
  const [isTransitioning, setIsTransitioning] = reactExports.useState(false);
  function go(next, dir) {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setDirection(dir);
    setTimeout(() => {
      setCurrent(next);
      setIsTransitioning(false);
    }, 80);
  }
  function goNext() {
    if (current === sorted.length - 1) {
      onComplete();
      return;
    }
    go(current + 1, 1);
  }
  function goPrev() {
    if (current === 0) return;
    go(current - 1, -1);
  }
  const memory = sorted[current];
  const theme = THEME_CONFIG[memory.theme] ?? THEME_CONFIG["romantic-finale"];
  const isLast = current === sorted.length - 1;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "relative min-h-screen flex flex-col overflow-hidden",
      "data-ocid": "memories.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { mode: "wait", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            className: "fixed inset-0 z-0",
            style: { background: theme.gradient },
            variants: bgVariants,
            initial: "enter",
            animate: "center",
            exit: "exit",
            transition: { duration: 1.4, ease: [0.25, 0.46, 0.45, 0.94] },
            children: theme.bgOrbs.map((orb) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.div,
              {
                className: "absolute rounded-full pointer-events-none",
                style: {
                  background: `radial-gradient(circle, ${orb.color} 0%, transparent 70%)`,
                  width: orb.size,
                  height: orb.size,
                  left: orb.x,
                  top: orb.y,
                  transform: "translate(-50%, -50%)"
                },
                animate: {
                  scale: [1, 1.15, 0.95, 1.1, 1],
                  opacity: [0.7, 1, 0.8, 0.9, 0.7]
                },
                transition: {
                  duration: 8,
                  repeat: Number.POSITIVE_INFINITY,
                  ease: "easeInOut"
                }
              },
              orb.id
            ))
          },
          `bg-${memory.theme}`
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { mode: "wait", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ThemeEmojis, { theme: memory.theme }, `emojis-${memory.theme}`) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative z-30 flex justify-center pt-8 gap-2", children: sorted.map((mem, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => go(i, i > current ? 1 : -1),
            className: "transition-cinematic p-1",
            "data-ocid": `memories.tab.${i + 1}`,
            "aria-label": `Memory ${i + 1}`,
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.div,
              {
                className: "rounded-full",
                animate: {
                  width: i === current ? 32 : 8,
                  height: 8,
                  background: i === current ? theme.accentColor : "rgba(180,130,150,0.45)",
                  boxShadow: i === current ? `0 0 12px ${theme.glowColor}` : "none"
                },
                transition: { duration: 0.45, ease: "easeOut" }
              }
            )
          },
          mem.id.toString()
        )) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative z-30 flex justify-center mt-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { mode: "wait", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            className: "flex items-center gap-2 px-5 py-1.5 rounded-full glass-morphic-pink",
            initial: { opacity: 0, y: -8, scale: 0.9 },
            animate: { opacity: 1, y: 0, scale: 1 },
            exit: { opacity: 0, y: 8, scale: 0.9 },
            transition: { duration: 0.5 },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xl", children: theme.icon }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: "font-display italic text-sm tracking-wide",
                  style: { color: theme.accentColor },
                  children: theme.label
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "span",
                {
                  className: "text-xs font-body ml-1",
                  style: { color: `${theme.accentColor}99` },
                  children: [
                    current + 1,
                    " / ",
                    sorted.length
                  ]
                }
              )
            ]
          },
          memory.theme
        ) }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "relative z-20 flex-1 flex flex-col items-center justify-center px-4 sm:px-6 py-8",
            style: { perspective: "1200px" },
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { mode: "wait", custom: direction, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              MemoryCard,
              {
                memory,
                theme,
                direction,
                index: current
              },
              memory.id.toString()
            ) })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-30 flex items-center justify-between px-6 sm:px-10 pb-10 gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.button,
            {
              type: "button",
              onClick: goPrev,
              disabled: current === 0,
              className: "px-7 py-3 rounded-full font-body text-sm tracking-wide glass-morphic transition-cinematic disabled:opacity-30 disabled:cursor-not-allowed",
              style: { color: "#7a3a5e" },
              whileHover: { scale: 1.05 },
              whileTap: { scale: 0.96 },
              "data-ocid": "memories.pagination_prev",
              children: "← Previous Memory"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.button,
            {
              type: "button",
              onClick: goNext,
              className: "relative px-8 py-3 rounded-full font-body text-sm tracking-wide text-white overflow-hidden",
              style: {
                background: `linear-gradient(135deg, ${theme.accentColor}dd, ${theme.accentColor})`,
                boxShadow: `0 8px 30px ${theme.glowColor}, 0 0 60px ${theme.glowColor}44`
              },
              whileHover: { scale: 1.06 },
              whileTap: { scale: 0.96 },
              "data-ocid": "memories.pagination_next",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "relative z-10", children: isLast ? "See Our Finale →" : "Our Next Memory →" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "absolute inset-0 opacity-40",
                    style: {
                      background: "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.5) 50%, transparent 100%)",
                      backgroundSize: "200% 100%",
                      animation: "shimmer 3s linear infinite"
                    }
                  }
                )
              ]
            }
          )
        ] })
      ]
    }
  );
}
function ThemeEmojis({ theme }) {
  const items = THEME_EMOJI_ITEMS[theme] ?? THEME_EMOJI_ITEMS["romantic-finale"];
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fixed inset-0 z-10 pointer-events-none overflow-hidden", children: items.map((item) => /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.div,
    {
      className: "absolute select-none",
      style: {
        left: `${item.x}%`,
        top: `${item.y}%`,
        fontSize: `${item.size}px`,
        filter: "drop-shadow(0 0 12px rgba(255,150,180,0.5))"
      },
      initial: { opacity: 0, scale: 0, y: 20 },
      animate: {
        opacity: [0, 0.85, 0.85, 0.7],
        scale: [0, 1.1, 1, 1.05],
        y: [20, 0, -8, 0]
      },
      exit: { opacity: 0, scale: 0, transition: { duration: 0.4 } },
      transition: {
        delay: item.delay,
        duration: item.dur,
        repeat: Number.POSITIVE_INFINITY,
        ease: "easeInOut"
      },
      children: item.emoji
    },
    item.id
  )) });
}
function MemoryCard({
  memory,
  theme,
  direction,
  index
}) {
  const words = memory.caption.split(" ");
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.div,
    {
      className: "w-full max-w-sm",
      custom: direction,
      variants: cardVariants,
      initial: "enter",
      animate: "center",
      exit: "exit",
      transition: {
        duration: 0.75,
        ease: [0.23, 1, 0.32, 1]
      },
      "data-ocid": `memories.item.${index + 1}`,
      children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "relative rounded-3xl p-[2px]",
          style: {
            background: `linear-gradient(145deg, ${theme.accentColor}55, ${theme.accentColor}22, ${theme.accentColor}44)`,
            boxShadow: `0 0 50px ${theme.glowColor}44, 0 0 100px ${theme.glowColor}22`
          },
          children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "rounded-3xl p-7 sm:p-10",
              style: {
                background: "rgba(255,255,255,0.82)",
                backdropFilter: "blur(28px) saturate(1.5)",
                WebkitBackdropFilter: "blur(28px) saturate(1.5)"
              },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-6", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "span",
                    {
                      className: "text-xs tracking-[0.4em] uppercase font-body",
                      style: { color: `${theme.accentColor}88` },
                      children: [
                        "Memory ",
                        index + 1
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    motion.span,
                    {
                      className: "text-3xl",
                      animate: {
                        scale: [1, 1.18, 1],
                        rotate: [0, -5, 5, 0]
                      },
                      transition: {
                        duration: 2.2,
                        repeat: Number.POSITIVE_INFINITY,
                        ease: "easeInOut"
                      },
                      children: theme.icon
                    }
                  )
                ] }),
                memory.assetKey ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                  PhotoFrame,
                  {
                    src: `/assets/memories/${memory.assetKey}`,
                    alt: `Memory ${index + 1}`,
                    theme,
                    memoryTheme: memory.theme
                  }
                ) : /* @__PURE__ */ jsxRuntimeExports.jsx(ThemeIllustration, { theme: memory.theme, themeConfig: theme }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-7", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  motion.p,
                  {
                    className: "font-display text-xl sm:text-2xl italic leading-relaxed text-center",
                    initial: "hidden",
                    animate: "show",
                    variants: {
                      hidden: {},
                      show: {
                        transition: { staggerChildren: 0.07, delayChildren: 0.3 }
                      }
                    },
                    children: words.map((word, wi) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                      CaptionWord,
                      {
                        word,
                        color: theme.accentColor,
                        glow: theme.captionGlow
                      },
                      `${memory.id.toString()}-w${wi}`
                    ))
                  }
                ) })
              ]
            }
          )
        }
      )
    }
  );
}
function CaptionWord({
  word,
  color,
  glow
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.span,
    {
      className: "inline-block mr-[0.22em]",
      variants: {
        hidden: { opacity: 0, y: 14, filter: "blur(6px)", scale: 0.92 },
        show: { opacity: 1, y: 0, filter: "blur(0px)", scale: 1 }
      },
      transition: { duration: 0.45, ease: [0.25, 0.46, 0.45, 0.94] },
      style: {
        color,
        textShadow: glow
      },
      children: word
    }
  );
}
function PhotoFrame({
  src,
  alt,
  theme,
  memoryTheme
}) {
  const isFinale = memoryTheme === "romantic-finale";
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.div,
    {
      className: "relative mb-2 mx-auto",
      style: {
        maxWidth: isFinale ? "200px" : "260px",
        borderRadius: isFinale ? "50% / 45%" : "20px",
        padding: "4px",
        background: theme.frameGradient,
        boxShadow: `0 12px 50px ${theme.glowColor}, 0 0 80px ${theme.glowColor}55`
      },
      animate: {
        boxShadow: [
          `0 12px 50px ${theme.glowColor}, 0 0 80px ${theme.glowColor}55`,
          `0 18px 70px ${theme.glowColor}, 0 0 120px ${theme.glowColor}77`,
          `0 12px 50px ${theme.glowColor}, 0 0 80px ${theme.glowColor}55`
        ]
      },
      transition: {
        duration: 3,
        repeat: Number.POSITIVE_INFINITY,
        ease: "easeInOut"
      },
      children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        "img",
        {
          src,
          alt,
          className: "w-full object-cover",
          style: {
            height: "360px",
            borderRadius: isFinale ? "calc(50% / 45% - 2px)" : "17px"
          }
        }
      )
    }
  );
}
const ILLUSTRATION_BG = {
  "flower-garden": "linear-gradient(145deg, #ffd6e8 0%, #ffb7d5 40%, #ff9ec0 100%)",
  "sunset-sky": "linear-gradient(145deg, #ffd580 0%, #ffad6e 40%, #ff8ca0 100%)",
  scrapbook: "linear-gradient(145deg, #f5e8d0 0%, #e8d5b0 40%, #d4b890 100%)",
  "birthday-gift": "linear-gradient(145deg, #ffeaa0 0%, #ffd060 40%, #ffb840 100%)",
  "lavender-fantasy": "linear-gradient(145deg, #e8d0f8 0%, #c8a8e8 40%, #a880d0 100%)",
  "romantic-finale": "linear-gradient(145deg, #ffb0cc 0%, #ff85b0 40%, #e85090 100%)"
};
const ILLUSTRATION_EMOJIS = {
  "flower-garden": [
    { id: "fi1", emoji: "🌸" },
    { id: "fi2", emoji: "🌺" },
    { id: "fi3", emoji: "🌷" },
    { id: "fi4", emoji: "💕" },
    { id: "fi5", emoji: "🌸" }
  ],
  "sunset-sky": [
    { id: "si1", emoji: "🌅" },
    { id: "si2", emoji: "🦋" },
    { id: "si3", emoji: "☀️" },
    { id: "si4", emoji: "🌸" },
    { id: "si5", emoji: "✨" }
  ],
  scrapbook: [
    { id: "sc1", emoji: "📷" },
    { id: "sc2", emoji: "💌" },
    { id: "sc3", emoji: "🎞️" },
    { id: "sc4", emoji: "🖼️" },
    { id: "sc5", emoji: "💕" }
  ],
  "birthday-gift": [
    { id: "bi1", emoji: "🎁" },
    { id: "bi2", emoji: "🎂" },
    { id: "bi3", emoji: "🎊" },
    { id: "bi4", emoji: "✨" },
    { id: "bi5", emoji: "🎉" }
  ],
  "lavender-fantasy": [
    { id: "li1", emoji: "✨" },
    { id: "li2", emoji: "🌟" },
    { id: "li3", emoji: "💫" },
    { id: "li4", emoji: "🌙" },
    { id: "li5", emoji: "⭐" }
  ],
  "romantic-finale": [
    { id: "ri1", emoji: "❤️" },
    { id: "ri2", emoji: "💕" },
    { id: "ri3", emoji: "🌹" },
    { id: "ri4", emoji: "💖" },
    { id: "ri5", emoji: "🌸" }
  ]
};
function ThemeIllustration({
  theme,
  themeConfig
}) {
  const bg = ILLUSTRATION_BG[theme] ?? ILLUSTRATION_BG["romantic-finale"];
  const emojis = ILLUSTRATION_EMOJIS[theme] ?? ILLUSTRATION_EMOJIS["romantic-finale"];
  const isScrapbook = theme === "scrapbook";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      className: "relative h-72 sm:h-80 rounded-2xl overflow-hidden flex items-center justify-center mb-2",
      style: {
        background: bg,
        boxShadow: `0 12px 50px ${themeConfig.glowColor}55`
      },
      initial: { opacity: 0, scale: 0.95 },
      animate: { opacity: 1, scale: 1 },
      transition: {
        duration: 0.6,
        delay: 0.15,
        ease: [0.25, 0.46, 0.45, 0.94]
      },
      children: [
        isScrapbook && /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "absolute inset-0 opacity-15",
            style: {
              backgroundImage: "repeating-linear-gradient(0deg, #8b5a2b 0, #8b5a2b 1px, transparent 1px, transparent 32px), repeating-linear-gradient(90deg, #8b5a2b 0, #8b5a2b 1px, transparent 1px, transparent 32px)"
            }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.span,
          {
            className: "text-8xl sm:text-9xl absolute",
            style: {
              filter: `drop-shadow(0 0 24px ${themeConfig.glowColor})`,
              opacity: 0.25
            },
            animate: { scale: [1, 1.06, 1], rotate: [0, 3, -3, 0] },
            transition: {
              duration: 6,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut"
            },
            children: themeConfig.icon
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-3 sm:gap-5 flex-wrap justify-center items-center p-4 relative z-10", children: emojis.map(({ id, emoji }, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.span,
          {
            className: "text-4xl sm:text-5xl",
            initial: { opacity: 0, scale: 0, rotate: -10 },
            animate: {
              opacity: 1,
              scale: [1, 1.1, 1],
              rotate: [0, i % 2 === 0 ? 6 : -6, 0]
            },
            transition: {
              opacity: { duration: 0.4, delay: 0.2 + i * 0.12 },
              scale: {
                delay: 0.2 + i * 0.12,
                duration: 3,
                repeat: Number.POSITIVE_INFINITY,
                ease: "easeInOut"
              },
              rotate: {
                delay: 0.2 + i * 0.12,
                duration: 4 + i * 0.5,
                repeat: Number.POSITIVE_INFINITY,
                ease: "easeInOut"
              }
            },
            style: {
              filter: `drop-shadow(0 4px 16px ${themeConfig.glowColor}88)`
            },
            children: emoji
          },
          id
        )) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "absolute inset-0 pointer-events-none opacity-30",
            style: {
              background: "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.5) 50%, transparent 100%)",
              backgroundSize: "200% 100%",
              animation: "shimmer 5s linear infinite"
            }
          }
        )
      ]
    }
  );
}
export {
  MemoriesStage
};
