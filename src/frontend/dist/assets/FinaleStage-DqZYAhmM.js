import { r as reactExports, j as jsxRuntimeExports, m as motion, A as AnimatePresence } from "./index-CtTa7k0i.js";
import { a as useFinaleMessage } from "./useBackend-DfRvJL0k.js";
const DEFAULT_LOVE_LETTER = `My dearest love,

Every morning I wake up grateful that you exist in this world — and even more grateful that you chose to be in mine.

You are my favourite story, my softest dream, and my greatest adventure all wrapped into one beautiful soul.

On your birthday, I want you to know: you are deeply, endlessly, completely loved.

Happy Birthday, my darling. ❤️

Forever yours,
Your Dodo 🌸`;
const LETTER_DECOR_ITEMS = [
  { id: "ld-1", emoji: "🌸" },
  { id: "ld-2", emoji: "💕" },
  { id: "ld-3", emoji: "🌸" }
];
const PHOTO_CORNER_PETALS = [
  { id: "cp-1", emoji: "🌸", style: { top: "-12px", left: "-12px" } },
  { id: "cp-2", emoji: "🌺", style: { top: "-12px", right: "-12px" } },
  { id: "cp-3", emoji: "🌷", style: { bottom: "-12px", left: "-12px" } },
  { id: "cp-4", emoji: "🌸", style: { bottom: "-12px", right: "-12px" } }
];
const BUTTERFLY_ITEMS = [
  { id: "bf-1", x: 15, delay: 0.5, duration: 9, startY: 80 },
  { id: "bf-2", x: 35, delay: 2, duration: 11, startY: 60 },
  { id: "bf-3", x: 60, delay: 0.8, duration: 8, startY: 90 },
  { id: "bf-4", x: 80, delay: 3, duration: 10, startY: 70 },
  { id: "bf-5", x: 50, delay: 1.5, duration: 12, startY: 85 }
];
const SCREEN_FLOWERS = [
  { id: "sf-01", emoji: "🌸", x: 5, y: 10, scale: 1.8, delay: 0 },
  { id: "sf-02", emoji: "🌺", x: 92, y: 8, scale: 1.6, delay: 0.2 },
  { id: "sf-03", emoji: "🌷", x: 3, y: 88, scale: 2, delay: 0.4 },
  { id: "sf-04", emoji: "🌸", x: 90, y: 85, scale: 1.7, delay: 0.6 },
  { id: "sf-05", emoji: "💐", x: 48, y: 5, scale: 1.9, delay: 0.8 },
  { id: "sf-06", emoji: "🌸", x: 20, y: 50, scale: 1.5, delay: 1 },
  { id: "sf-07", emoji: "🌺", x: 78, y: 45, scale: 1.6, delay: 1.2 },
  { id: "sf-08", emoji: "🌸", x: 55, y: 92, scale: 1.8, delay: 1.4 },
  { id: "sf-09", emoji: "🌷", x: 30, y: 20, scale: 1.4, delay: 1.6 },
  { id: "sf-10", emoji: "🌸", x: 70, y: 22, scale: 1.5, delay: 1.8 },
  { id: "sf-11", emoji: "💐", x: 10, y: 68, scale: 1.7, delay: 2 },
  { id: "sf-12", emoji: "🌺", x: 86, y: 65, scale: 1.6, delay: 2.2 }
];
const BOKEH_DOTS = Array.from({ length: 20 }, (_, i) => ({
  id: `bk-${i + 1}`,
  x: (i * 37 + 13) % 100,
  y: (i * 53 + 7) % 100,
  size: i % 4 * 6 + 6,
  opacity: 0.15 + i % 5 * 0.06,
  duration: 4 + i % 4 * 2,
  delay: i % 6 * 0.8
}));
const CELEBRATION_EMOJIS = Array.from({ length: 24 }, (_, i) => ({
  id: `ce-${i + 1}`,
  emoji: ["🌸", "❤️", "💕", "✨", "🦋", "🌟", "💗", "🌺"][i % 8],
  x: (i * 17 + 7) % 96,
  delay: i % 7 * 0.5,
  duration: 6 + i % 5
}));
function FinaleStage({ audioRef: _audioRef }) {
  const { data: finale } = useFinaleMessage();
  const loveLetter = (finale == null ? void 0 : finale.loveLetter) ?? DEFAULT_LOVE_LETTER;
  const letterLines = reactExports.useMemo(() => loveLetter.split("\n"), [loveLetter]);
  const [visibleLines, setVisibleLines] = reactExports.useState(0);
  const [phase, setPhase] = reactExports.useState("letter");
  const phaseRef = reactExports.useRef(phase);
  phaseRef.current = phase;
  reactExports.useEffect(() => {
    if (phase !== "letter") return;
    if (visibleLines >= letterLines.length) {
      const t2 = setTimeout(() => setPhase("climax"), 900);
      return () => clearTimeout(t2);
    }
    const delay = visibleLines === 0 ? 600 : 360;
    const t = setTimeout(() => setVisibleLines((n) => n + 1), delay);
    return () => clearTimeout(t);
  }, [visibleLines, letterLines.length, phase]);
  reactExports.useEffect(() => {
    if (phase === "climax") {
      const t = setTimeout(() => setPhase("flowers"), 3e3);
      return () => clearTimeout(t);
    }
    if (phase === "flowers") {
      const t = setTimeout(() => setPhase("fade"), 4e3);
      return () => clearTimeout(t);
    }
  }, [phase]);
  const showCelebration = phase === "climax" || phase === "flowers" || phase === "fade";
  const showFlowers = phase === "flowers" || phase === "fade";
  const showFade = phase === "fade";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "relative min-h-screen flex flex-col",
      "data-ocid": "finale.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "fixed inset-0 z-0",
            style: {
              background: "linear-gradient(135deg, #fff0f6 0%, #ffe4f0 25%, #f5e4ff 50%, #ffe8e8 75%, #fff4e8 100%)"
            }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "fixed inset-0 z-0 animate-shimmer",
            style: {
              background: "linear-gradient(120deg, transparent 0%, rgba(255,200,230,0.18) 50%, transparent 100%)",
              backgroundSize: "200% 100%"
            }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fixed inset-0 z-0 pointer-events-none overflow-hidden", children: BOKEH_DOTS.map((dot) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            className: "absolute rounded-full",
            style: {
              left: `${dot.x}%`,
              top: `${dot.y}%`,
              width: dot.size,
              height: dot.size,
              background: "radial-gradient(circle, rgba(255,183,197,0.7) 0%, rgba(220,160,210,0.3) 60%, transparent 100%)",
              opacity: dot.opacity,
              filter: "blur(3px)"
            },
            animate: {
              scale: [1, 1.5, 1],
              opacity: [dot.opacity, dot.opacity * 2, dot.opacity]
            },
            transition: {
              duration: dot.duration,
              delay: dot.delay,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut"
            }
          },
          dot.id
        )) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(FairyLights, {}),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10 flex flex-col md:flex-row min-h-screen", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              className: "relative flex-1 flex flex-col justify-center px-8 md:px-16 py-16 md:py-20",
              initial: { opacity: 0, x: -50 },
              animate: { opacity: 1, x: 0 },
              transition: { duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94] },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  motion.div,
                  {
                    className: "mb-8",
                    initial: { opacity: 0 },
                    animate: { opacity: 1 },
                    transition: { delay: 0.4 },
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-3 mb-3", children: LETTER_DECOR_ITEMS.map(({ id, emoji }, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                        motion.span,
                        {
                          className: "text-2xl",
                          animate: { y: [0, -8, 0] },
                          transition: {
                            duration: 2.5,
                            delay: i * 0.5,
                            repeat: Number.POSITIVE_INFINITY,
                            ease: "easeInOut"
                          },
                          children: emoji
                        },
                        id
                      )) }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "p",
                        {
                          className: "text-xs tracking-[0.4em] uppercase font-body",
                          style: { color: "rgba(180,120,150,0.85)" },
                          children: "A Letter Written With Love"
                        }
                      )
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "card-romantic p-8 md:p-10 max-w-lg",
                    "data-ocid": "finale.card",
                    children: letterLines.map((line, lineIdx) => {
                      const lineKey = `ll-${lineIdx}-${line.slice(0, 8)}`;
                      const isHeading = lineIdx === 0;
                      const isEmpty = line === "";
                      return /* @__PURE__ */ jsxRuntimeExports.jsx(
                        motion.p,
                        {
                          className: `leading-relaxed ${isHeading ? "font-display text-2xl md:text-3xl italic mb-4" : isEmpty ? "h-3" : "font-body text-base md:text-lg mb-3"}`,
                          style: {
                            color: isHeading ? "#7a3a5e" : line.startsWith("Happy") ? "#c03060" : line.startsWith("Forever") || line.startsWith("Your") ? "#8a4a6e" : "#5a3a4a",
                            textShadow: isHeading ? "0 0 20px rgba(219,112,147,0.25)" : void 0
                          },
                          initial: { opacity: 0, y: 10, filter: "blur(4px)" },
                          animate: lineIdx < visibleLines ? { opacity: 1, y: 0, filter: "blur(0px)" } : { opacity: 0, y: 10, filter: "blur(4px)" },
                          transition: {
                            duration: 0.7,
                            ease: [0.25, 0.46, 0.45, 0.94]
                          },
                          children: line || " "
                        },
                        lineKey
                      );
                    })
                  }
                )
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              className: "relative flex-1 flex items-center justify-center p-8 md:p-12",
              initial: { opacity: 0, x: 50 },
              animate: { opacity: 1, x: 0 },
              transition: {
                duration: 1.2,
                ease: [0.25, 0.46, 0.45, 0.94],
                delay: 0.3
              },
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(RomanticPhotoPanel, { photoKey: finale == null ? void 0 : finale.photoKey })
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: showCelebration && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            className: "fixed inset-0 z-40 flex items-end justify-center pb-16 pointer-events-none",
            initial: { opacity: 0 },
            animate: { opacity: 1 },
            transition: { duration: 0.8 },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                motion.div,
                {
                  className: "absolute inset-0",
                  style: {
                    background: "radial-gradient(ellipse at center, rgba(255,183,197,0.45) 0%, rgba(220,160,216,0.22) 50%, transparent 80%)"
                  },
                  animate: { scale: [1, 1.15, 1] },
                  transition: {
                    duration: 3,
                    repeat: Number.POSITIVE_INFINITY,
                    ease: "easeInOut"
                  }
                }
              ),
              CELEBRATION_EMOJIS.map((item) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                motion.div,
                {
                  className: "absolute text-3xl pointer-events-none",
                  style: { left: `${item.x}%`, bottom: "-5%" },
                  animate: {
                    y: ["-5vh", "-55vh", "-115vh"],
                    opacity: [0, 0.9, 0]
                  },
                  transition: {
                    duration: item.duration,
                    delay: item.delay,
                    repeat: Number.POSITIVE_INFINITY,
                    ease: "easeOut"
                  },
                  children: item.emoji
                },
                item.id
              )),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                motion.div,
                {
                  className: "relative z-10 text-center px-6 pointer-events-auto",
                  initial: { scale: 0.6, opacity: 0, y: 40 },
                  animate: { scale: 1, opacity: 1, y: 0 },
                  transition: {
                    delay: 0.4,
                    duration: 1,
                    type: "spring",
                    stiffness: 110,
                    damping: 14
                  },
                  "data-ocid": "finale.success_state",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "div",
                    {
                      className: "card-romantic px-10 py-8 glow-romantic",
                      style: {
                        background: "rgba(255, 243, 250, 0.92)",
                        boxShadow: "0 0 60px rgba(219,112,147,0.4), 0 0 120px rgba(255,182,193,0.25), 0 20px 60px rgba(219,112,147,0.2)"
                      },
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          motion.div,
                          {
                            className: "text-5xl mb-4",
                            animate: { scale: [1, 1.18, 1] },
                            transition: {
                              duration: 1.4,
                              repeat: Number.POSITIVE_INFINITY,
                              ease: "easeInOut"
                            },
                            children: "❤️"
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(SparklesBurst, {}),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          motion.h2,
                          {
                            className: "font-display text-4xl md:text-5xl italic animate-text-glow",
                            style: { color: "#c03060" },
                            animate: {
                              textShadow: [
                                "0 0 20px rgba(219,112,147,0.5), 0 0 40px rgba(255,182,193,0.3)",
                                "0 0 40px rgba(219,112,147,0.9), 0 0 80px rgba(255,182,193,0.6), 0 0 120px rgba(220,160,210,0.4)",
                                "0 0 20px rgba(219,112,147,0.5), 0 0 40px rgba(255,182,193,0.3)"
                              ]
                            },
                            transition: {
                              duration: 2,
                              repeat: Number.POSITIVE_INFINITY,
                              ease: "easeInOut"
                            },
                            children: "Happy Birthday"
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          motion.h2,
                          {
                            className: "font-display text-4xl md:text-5xl italic mt-1",
                            style: { color: "#a02050" },
                            animate: {
                              textShadow: [
                                "0 0 20px rgba(180,60,100,0.4)",
                                "0 0 50px rgba(180,60,100,0.8), 0 0 90px rgba(255,120,160,0.4)",
                                "0 0 20px rgba(180,60,100,0.4)"
                              ]
                            },
                            transition: {
                              duration: 2,
                              delay: 0.5,
                              repeat: Number.POSITIVE_INFINITY,
                              ease: "easeInOut"
                            },
                            children: "to My Love ❤️"
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          motion.p,
                          {
                            className: "mt-5 font-body text-base",
                            style: { color: "rgba(160,80,110,0.85)" },
                            initial: { opacity: 0, y: 8 },
                            animate: { opacity: 1, y: 0 },
                            transition: { delay: 1.2 },
                            children: "Every moment with you is a gift I cherish forever 🌸"
                          }
                        )
                      ]
                    }
                  )
                }
              )
            ]
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: showFlowers && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            className: "fixed inset-0 z-50 pointer-events-none overflow-hidden",
            initial: { opacity: 0 },
            animate: { opacity: 1 },
            transition: { duration: 0.6 },
            children: [
              SCREEN_FLOWERS.map(({ id, emoji, x, y, scale, delay }) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                motion.div,
                {
                  className: "absolute pointer-events-none",
                  style: { left: `${x}%`, top: `${y}%` },
                  initial: { scale: 0, opacity: 0 },
                  animate: { scale, opacity: 0.9 },
                  transition: {
                    duration: 1.2,
                    delay,
                    type: "spring",
                    stiffness: 80
                  },
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: `${scale * 28}px` }, children: emoji })
                },
                id
              )),
              BUTTERFLY_ITEMS.map(({ id, delay, duration, startY }) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                motion.div,
                {
                  className: "absolute text-4xl pointer-events-none",
                  style: { top: `${startY}%` },
                  initial: { x: "-10vw", opacity: 0 },
                  animate: {
                    x: "110vw",
                    y: [-20, 15, -10, 20, -15],
                    opacity: [0, 0.8, 0.9, 0.8, 0]
                  },
                  transition: {
                    duration,
                    delay,
                    ease: "easeInOut",
                    y: { duration: duration / 2, repeat: 2, ease: "easeInOut" }
                  },
                  children: "🦋"
                },
                id
              )),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                motion.div,
                {
                  className: "absolute inset-0",
                  style: {
                    background: "radial-gradient(ellipse at 50% 50%, rgba(255,200,210,0.6) 0%, rgba(255,183,197,0.35) 40%, rgba(255,230,245,0.15) 70%, transparent 100%)"
                  },
                  initial: { scale: 0.3, opacity: 0 },
                  animate: { scale: 2.5, opacity: 1 },
                  transition: { duration: 3.5, ease: "easeOut" }
                }
              )
            ]
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: showFade && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            className: "fixed inset-0 z-60 flex flex-col items-center justify-center pointer-events-none",
            initial: { opacity: 0 },
            animate: { opacity: 1 },
            transition: { duration: 2.5, ease: "easeInOut" },
            style: {
              background: "linear-gradient(135deg, rgba(255,240,248,0.85) 0%, rgba(255,220,240,0.88) 40%, rgba(248,230,255,0.9) 70%, rgba(255,245,235,0.85) 100%)",
              backdropFilter: "blur(8px)"
            },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                motion.p,
                {
                  className: "font-display text-xl md:text-2xl italic text-center px-8",
                  style: {
                    color: "#a05070",
                    textShadow: "0 0 30px rgba(219,112,147,0.4)"
                  },
                  initial: { opacity: 0, y: 20 },
                  animate: { opacity: 1, y: 0 },
                  transition: { delay: 1.5, duration: 1.2 },
                  "data-ocid": "finale.fade_message",
                  children: "Made with all my love ❤️"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                motion.div,
                {
                  className: "mt-4 flex gap-3",
                  initial: { opacity: 0 },
                  animate: { opacity: 1 },
                  transition: { delay: 2.2, duration: 1 },
                  children: ["first-petal", "heart", "second-petal"].map(
                    (key, emojiIdx) => {
                      const emojiMap = {
                        "first-petal": "🌸",
                        heart: "💕",
                        "second-petal": "🌸"
                      };
                      return /* @__PURE__ */ jsxRuntimeExports.jsx(
                        motion.span,
                        {
                          className: "text-3xl",
                          animate: { y: [0, -10, 0] },
                          transition: {
                            duration: 2,
                            delay: emojiIdx * 0.4,
                            repeat: Number.POSITIVE_INFINITY
                          },
                          children: emojiMap[key]
                        },
                        key
                      );
                    }
                  )
                }
              )
            ]
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative z-20 py-4 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "p",
          {
            className: "text-xs font-body",
            style: { color: "rgba(180,120,150,0.5)" },
            children: [
              "© ",
              (/* @__PURE__ */ new Date()).getFullYear(),
              ". Built with love using",
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "a",
                {
                  href: `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`,
                  target: "_blank",
                  rel: "noopener noreferrer",
                  style: { color: "rgba(200,100,140,0.7)" },
                  children: "caffeine.ai"
                }
              )
            ]
          }
        ) })
      ]
    }
  );
}
function RomanticPhotoPanel({ photoKey }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative w-full max-w-md", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "absolute inset-0 rounded-3xl animate-glow-pulse",
        style: {
          background: "rgba(255,183,197,0.18)",
          transform: "scale(1.1)",
          filter: "blur(25px)"
        }
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "absolute inset-0 rounded-3xl",
        style: {
          background: "rgba(220,160,216,0.14)",
          transform: "scale(1.25)",
          filter: "blur(42px)"
        }
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "relative rounded-3xl overflow-hidden",
        style: {
          border: "2px solid rgba(219,112,147,0.5)",
          boxShadow: "0 0 30px rgba(219,112,147,0.35), 0 0 60px rgba(255,182,193,0.2), inset 0 0 30px rgba(255,183,197,0.1)"
        },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(KenBurnsPhoto, { src: photoKey }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "absolute inset-0 pointer-events-none",
              style: {
                boxShadow: "inset 0 0 50px rgba(255,183,197,0.4)",
                background: "linear-gradient(to bottom, rgba(255,240,248,0.25) 0%, transparent 30%, transparent 70%, rgba(255,220,240,0.4) 100%)"
              }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "absolute inset-0 animate-shimmer pointer-events-none",
              style: { backgroundSize: "200% 100%" }
            }
          )
        ]
      }
    ),
    PHOTO_CORNER_PETALS.map(({ id, emoji, style }) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        className: "absolute text-2xl pointer-events-none",
        style,
        animate: { y: [0, -8, 0], rotate: [0, 12, 0] },
        transition: {
          duration: 3,
          delay: Math.random() * 1.5,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut"
        },
        children: emoji
      },
      id
    ))
  ] });
}
function KenBurnsPhoto({ src }) {
  const imgSrc = src ? `/assets/memories/${src}` : "/assets/generated/finale-romantic-photo.dim_800x600.jpg";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative overflow-hidden", style: { height: "420px" }, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.img,
      {
        src: imgSrc,
        alt: "Our beautiful moment",
        className: "w-full h-full object-cover",
        animate: {
          scale: [1, 1.08, 1.04],
          x: [0, -10, 5],
          y: [0, -8, 4]
        },
        transition: {
          duration: 20,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
          repeatType: "mirror"
        }
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "absolute inset-0 pointer-events-none",
        style: {
          background: "radial-gradient(ellipse at 50% 50%, transparent 40%, rgba(180,80,130,0.25) 100%)"
        }
      }
    )
  ] });
}
const SPARKLE_POSITIONS = [
  { id: "sp-1", x: -30, y: -20, delay: 0 },
  { id: "sp-2", x: 30, y: -25, delay: 0.3 },
  { id: "sp-3", x: -25, y: 25, delay: 0.6 },
  { id: "sp-4", x: 28, y: 22, delay: 0.9 },
  { id: "sp-5", x: 0, y: -35, delay: 0.15 },
  { id: "sp-6", x: -40, y: 0, delay: 0.45 },
  { id: "sp-7", x: 40, y: 0, delay: 0.75 },
  { id: "sp-8", x: 0, y: 35, delay: 1 }
];
function SparklesBurst() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 pointer-events-none", children: SPARKLE_POSITIONS.map(({ id, x, y, delay }) => /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.div,
    {
      className: "absolute text-lg",
      style: { left: "50%", top: "50%" },
      initial: { opacity: 0, scale: 0, x: 0, y: 0 },
      animate: {
        opacity: [0, 1, 0.8, 0],
        scale: [0, 1.4, 1, 0],
        x,
        y
      },
      transition: {
        duration: 2.5,
        delay,
        repeat: Number.POSITIVE_INFINITY,
        repeatDelay: 1.5
      },
      children: "✨"
    },
    id
  )) });
}
const FAIRY_LIGHT_POSITIONS = Array.from({ length: 30 }, (_, i) => ({
  id: `fl-${i + 1}`,
  x: (i * 41 + 3) % 100,
  y: (i * 29 + 7) % 100,
  size: i % 3 * 2 + 3,
  duration: 2 + i % 4,
  delay: i % 8 * 0.35
}));
function FairyLights() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fixed inset-0 z-0 pointer-events-none overflow-hidden", children: FAIRY_LIGHT_POSITIONS.map(({ id, x, y, size, duration, delay }) => /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.div,
    {
      className: "absolute rounded-full",
      style: {
        left: `${x}%`,
        top: `${y}%`,
        width: size,
        height: size,
        background: "radial-gradient(circle, rgba(255,230,180,0.95) 0%, rgba(255,200,210,0.5) 50%, transparent 100%)",
        filter: `blur(${size > 5 ? 1 : 0}px)`
      },
      animate: {
        opacity: [0.2, 1, 0.2],
        scale: [0.8, 1.4, 0.8]
      },
      transition: {
        duration,
        delay,
        repeat: Number.POSITIVE_INFINITY,
        ease: "easeInOut"
      }
    },
    id
  )) });
}
export {
  FinaleStage
};
