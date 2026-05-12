import { r as reactExports, j as jsxRuntimeExports, m as motion, F as FloatingElements } from "./index-CtTa7k0i.js";
import { u as useAnimation } from "./use-animation-CrTkaJtn.js";
const SPARKLE_POSITIONS = [
  { id: "sp-a", x: -90, y: -80, scale: 1.2, rotateBase: 0 },
  { id: "sp-b", x: 90, y: -70, scale: 0.9, rotateBase: 45 },
  { id: "sp-c", x: -70, y: 60, scale: 1, rotateBase: 90 },
  { id: "sp-d", x: 70, y: 55, scale: 1.1, rotateBase: 135 },
  { id: "sp-e", x: -120, y: 10, scale: 0.8, rotateBase: 180 },
  { id: "sp-f", x: 115, y: 15, scale: 1.3, rotateBase: 225 },
  { id: "sp-g", x: 20, y: -110, scale: 0.9, rotateBase: 270 },
  { id: "sp-h", x: -35, y: 100, scale: 1, rotateBase: 315 },
  { id: "sp-i", x: 50, y: -90, scale: 1.1, rotateBase: 20 },
  { id: "sp-j", x: -55, y: -50, scale: 0.7, rotateBase: 60 },
  { id: "sp-k", x: 100, y: -30, scale: 0.8, rotateBase: 100 },
  { id: "sp-l", x: -100, y: 80, scale: 1, rotateBase: 150 }
];
const BURST_PETALS = [
  { id: "bp-1", emoji: "🌸", angle: 0, dist: 160, delay: 0 },
  { id: "bp-2", emoji: "🌷", angle: 30, dist: 200, delay: 0.05 },
  { id: "bp-3", emoji: "✨", angle: 60, dist: 180, delay: 0.1 },
  { id: "bp-4", emoji: "🌺", angle: 90, dist: 220, delay: 0.08 },
  { id: "bp-5", emoji: "💖", angle: 120, dist: 170, delay: 0.12 },
  { id: "bp-6", emoji: "🌸", angle: 150, dist: 200, delay: 0.04 },
  { id: "bp-7", emoji: "✨", angle: 180, dist: 185, delay: 0.15 },
  { id: "bp-8", emoji: "🌷", angle: 210, dist: 210, delay: 0.07 },
  { id: "bp-9", emoji: "💫", angle: 240, dist: 190, delay: 0.11 },
  { id: "bp-10", emoji: "🌺", angle: 270, dist: 175, delay: 0.03 },
  { id: "bp-11", emoji: "🌸", angle: 300, dist: 205, delay: 0.09 },
  { id: "bp-12", emoji: "💗", angle: 330, dist: 195, delay: 0.06 }
];
const WORD_ITEMS = [
  { id: "w00", word: "For" },
  { id: "w01", word: "the" },
  { id: "w02", word: "girl" },
  { id: "w03", word: "who" },
  { id: "w04", word: "turned" },
  { id: "w05", word: "my" },
  { id: "w06", word: "life" },
  { id: "w07", word: "into" },
  { id: "w08", word: "something" },
  { id: "w09", word: "beautiful" },
  { id: "w10", word: "❤️" }
];
const T_TEXT_START = 2e3;
const T_BOX_APPEAR = 5200;
const T_BOX_SHAKE = 9e3;
const T_LID_OPEN = 11200;
const T_BURST = 13e3;
const T_FLASH = 13200;
const T_COMPLETE = 15600;
function OpeningStage({ onComplete }) {
  const [internalPhase, setInternalPhase] = reactExports.useState("fade-in");
  const [wordsVisible, setWordsVisible] = reactExports.useState(0);
  const [lidOpen, setLidOpen] = reactExports.useState(false);
  const [burstActive, setBurstActive] = reactExports.useState(false);
  const [flashActive, setFlashActive] = reactExports.useState(false);
  const shakeControls = useAnimation();
  const timers = reactExports.useRef([]);
  const schedule = reactExports.useCallback((fn, ms) => {
    const t = setTimeout(fn, ms);
    timers.current.push(t);
  }, []);
  const clearAll = reactExports.useCallback(() => {
    for (const t of timers.current) clearTimeout(t);
    timers.current = [];
  }, []);
  reactExports.useEffect(() => {
    if (internalPhase !== "text") return;
    let idx = 0;
    const tick = () => {
      idx += 1;
      setWordsVisible(idx);
      if (idx < WORD_ITEMS.length) schedule(tick, 280);
    };
    schedule(tick, 350);
  }, [internalPhase, schedule]);
  reactExports.useEffect(() => {
    schedule(() => setInternalPhase("text"), T_TEXT_START);
    schedule(() => setInternalPhase("gift"), T_BOX_APPEAR);
    schedule(async () => {
      setInternalPhase("shake");
      await shakeControls.start({
        x: [0, -14, 14, -10, 10, -6, 6, 0],
        rotate: [0, -3, 3, -2, 2, -1, 1, 0],
        transition: { duration: 1.3, ease: "easeInOut" }
      });
    }, T_BOX_SHAKE);
    schedule(() => {
      setInternalPhase("open");
      setLidOpen(true);
    }, T_LID_OPEN);
    schedule(() => {
      setInternalPhase("burst");
      setBurstActive(true);
    }, T_BURST);
    schedule(() => {
      setFlashActive(true);
      setTimeout(() => setFlashActive(false), 700);
    }, T_FLASH);
    schedule(onComplete, T_COMPLETE);
    return clearAll;
  }, [onComplete, schedule, clearAll, shakeControls]);
  const handleSkip = reactExports.useCallback(() => {
    clearAll();
    onComplete();
  }, [clearAll, onComplete]);
  const showGift = internalPhase === "gift" || internalPhase === "shake" || internalPhase === "open" || internalPhase === "burst";
  const showText = internalPhase === "text" || internalPhase === "gift" || internalPhase === "shake";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "fixed inset-0 flex flex-col items-center justify-center overflow-hidden",
      "data-ocid": "opening.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            className: "fixed inset-0 z-0",
            animate: {
              background: [
                "radial-gradient(ellipse 130% 90% at 50% -10%, rgba(255,200,220,0.92) 0%, rgba(255,230,245,0.72) 38%, rgba(240,210,255,0.48) 68%, #fff5f8 100%)",
                "radial-gradient(ellipse 120% 80% at 25% 15%, rgba(255,183,197,0.88) 0%, rgba(255,215,235,0.65) 40%, rgba(220,185,255,0.4) 70%, #fff0fa 100%)",
                "radial-gradient(ellipse 150% 100% at 75% 5%, rgba(255,210,225,0.9) 0%, rgba(255,225,240,0.68) 35%, rgba(230,200,255,0.42) 68%, #fff8f5 100%)",
                "radial-gradient(ellipse 130% 90% at 50% -10%, rgba(255,200,220,0.92) 0%, rgba(255,230,245,0.72) 38%, rgba(240,210,255,0.48) 68%, #fff5f8 100%)"
              ]
            },
            transition: {
              duration: 15,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut"
            }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "fixed inset-0 z-0 pointer-events-none",
            style: {
              background: "radial-gradient(ellipse 45% 65% at 15% 25%, rgba(255,195,215,0.38) 0%, transparent 70%), radial-gradient(ellipse 35% 50% at 85% 75%, rgba(200,165,220,0.32) 0%, transparent 65%)"
            }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "fixed inset-x-0 bottom-0 z-0 pointer-events-none h-2/3",
            style: {
              background: "radial-gradient(ellipse 80% 60% at 50% 100%, rgba(255,183,197,0.45) 0%, rgba(255,215,235,0.2) 60%, transparent 100%)"
            }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(FloatingElements, { stage: "opening" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            className: "fixed inset-0 z-40 pointer-events-none",
            animate: { opacity: flashActive ? 0.72 : 0 },
            transition: { duration: 0.35, ease: "easeOut" },
            style: {
              background: "radial-gradient(ellipse 85% 65% at 50% 50%, rgba(255,220,235,0.97) 0%, rgba(255,183,197,0.85) 50%, transparent 100%)"
            }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-20 flex flex-col items-center justify-center w-full h-full gap-10 px-8", children: [
          internalPhase === "fade-in" && /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              initial: { opacity: 0, scale: 0.9 },
              animate: { opacity: 1, scale: 1 },
              transition: { duration: 1.8, ease: [0.25, 0.46, 0.45, 0.94] },
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                "p",
                {
                  className: "text-4xl",
                  style: { filter: "drop-shadow(0 0 20px rgba(219,112,147,0.5))" },
                  children: "✨"
                }
              )
            }
          ),
          showText && /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              className: "text-center max-w-3xl",
              initial: { opacity: 0, y: 24 },
              animate: { opacity: 1, y: 0 },
              transition: { duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94] },
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                "p",
                {
                  className: "font-display text-4xl md:text-6xl leading-loose tracking-wide",
                  style: { color: "oklch(0.44 0.16 340)", fontStyle: "italic" },
                  children: WORD_ITEMS.map(({ id, word }, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                    motion.span,
                    {
                      className: "inline-block mr-2",
                      initial: {
                        opacity: 0,
                        y: 14,
                        filter: "blur(5px)",
                        scale: 0.93
                      },
                      animate: {
                        opacity: idx < wordsVisible ? 1 : 0,
                        y: idx < wordsVisible ? 0 : 14,
                        filter: idx < wordsVisible ? "blur(0px)" : "blur(5px)",
                        scale: idx < wordsVisible ? 1 : 0.93
                      },
                      transition: {
                        duration: 0.55,
                        ease: [0.25, 0.46, 0.45, 0.94]
                      },
                      style: {
                        textShadow: "0 0 22px rgba(219,112,147,0.55), 0 0 44px rgba(255,182,193,0.32)"
                      },
                      children: word
                    },
                    id
                  ))
                }
              )
            }
          ),
          showGift && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              className: "relative flex flex-col items-center",
              initial: { opacity: 0, scale: 0.55, y: 70 },
              animate: { opacity: 1, scale: 1, y: 0 },
              transition: {
                duration: 1.5,
                ease: [0.34, 1.56, 0.64, 1],
                delay: 0.15
              },
              children: [
                SPARKLE_POSITIONS.map((sp) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                  motion.div,
                  {
                    className: "absolute text-xl pointer-events-none select-none",
                    style: { left: "50%", top: "40%" },
                    animate: {
                      x: [sp.x * 0.28, sp.x, sp.x * 0.88, sp.x],
                      y: [sp.y * 0.28, sp.y, sp.y * 0.88, sp.y],
                      opacity: [
                        0,
                        internalPhase === "shake" || internalPhase === "open" || internalPhase === "burst" ? 1 : 0.55,
                        0.72,
                        internalPhase === "shake" || internalPhase === "open" || internalPhase === "burst" ? 1 : 0.55
                      ],
                      rotate: [0, sp.rotateBase, sp.rotateBase + 25, sp.rotateBase],
                      scale: [0.45, sp.scale, sp.scale * 1.18, sp.scale]
                    },
                    transition: {
                      duration: 3.8,
                      repeat: Number.POSITIVE_INFINITY,
                      ease: "easeInOut",
                      delay: sp.rotateBase * 6e-3
                    },
                    children: "✨"
                  },
                  sp.id
                )),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  motion.div,
                  {
                    animate: shakeControls,
                    style: {
                      filter: "drop-shadow(0 24px 64px rgba(219,112,147,0.42))"
                    },
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        motion.div,
                        {
                          className: "absolute pointer-events-none",
                          style: {
                            inset: "-30%",
                            background: "radial-gradient(ellipse 70% 55% at 50% 65%, rgba(255,183,197,0.68) 0%, rgba(255,200,230,0.38) 50%, transparent 100%)",
                            filter: "blur(22px)"
                          },
                          animate: {
                            opacity: internalPhase === "open" || internalPhase === "burst" ? [0.65, 1, 0.72] : [0.3, 0.52, 0.3],
                            scale: internalPhase === "open" || internalPhase === "burst" ? [1, 1.18, 1.06] : 1
                          },
                          transition: {
                            duration: 1.6,
                            repeat: Number.POSITIVE_INFINITY,
                            ease: "easeInOut"
                          }
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", style: { width: 220 }, children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsxs(
                          motion.div,
                          {
                            style: {
                              transformOrigin: "50% 100%",
                              position: "relative",
                              zIndex: 10
                            },
                            animate: lidOpen ? { y: -100, rotate: -14, opacity: 0 } : { y: 0, rotate: 0, opacity: 1 },
                            transition: { duration: 1.3, ease: [0.34, 1.2, 0.64, 1] },
                            children: [
                              /* @__PURE__ */ jsxRuntimeExports.jsx(
                                "div",
                                {
                                  style: {
                                    width: 220,
                                    height: 54,
                                    background: "linear-gradient(135deg, oklch(0.88 0.065 340) 0%, oklch(0.82 0.09 340) 50%, oklch(0.78 0.105 310) 100%)",
                                    borderRadius: "12px 12px 4px 4px",
                                    boxShadow: "0 4px 22px rgba(219,112,147,0.32), inset 0 1px 0 rgba(255,255,255,0.62)",
                                    position: "relative",
                                    overflow: "hidden"
                                  },
                                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                                    "div",
                                    {
                                      style: {
                                        position: "absolute",
                                        left: "50%",
                                        top: 0,
                                        bottom: 0,
                                        width: 26,
                                        transform: "translateX(-50%)",
                                        background: "linear-gradient(180deg, rgba(255,255,255,0.72) 0%, rgba(255,200,220,0.82) 50%, rgba(255,255,255,0.68) 100%)",
                                        boxShadow: "0 0 8px rgba(255,150,180,0.38)"
                                      }
                                    }
                                  )
                                }
                              ),
                              /* @__PURE__ */ jsxRuntimeExports.jsx(
                                motion.div,
                                {
                                  className: "absolute -top-7 left-1/2 -translate-x-1/2",
                                  animate: {
                                    scale: internalPhase === "shake" ? [1, 1.12, 1, 1.09, 1] : 1,
                                    rotate: internalPhase === "shake" ? [0, -6, 6, -3, 0] : 0
                                  },
                                  transition: {
                                    duration: 1.2,
                                    repeat: internalPhase === "shake" ? Number.POSITIVE_INFINITY : 0,
                                    ease: "easeInOut"
                                  },
                                  children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", style: { width: 88, height: 52 }, children: [
                                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                                      "div",
                                      {
                                        style: {
                                          position: "absolute",
                                          width: 36,
                                          height: 30,
                                          background: "linear-gradient(135deg, rgba(255,200,220,0.95) 0%, rgba(255,145,175,0.9) 100%)",
                                          borderRadius: "50% 0 50% 0",
                                          left: 4,
                                          top: 12,
                                          transform: "rotate(-20deg)",
                                          boxShadow: "0 2px 10px rgba(219,112,147,0.42)"
                                        }
                                      }
                                    ),
                                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                                      "div",
                                      {
                                        style: {
                                          position: "absolute",
                                          width: 36,
                                          height: 30,
                                          background: "linear-gradient(225deg, rgba(255,200,220,0.95) 0%, rgba(255,145,175,0.9) 100%)",
                                          borderRadius: "0 50% 0 50%",
                                          right: 4,
                                          top: 12,
                                          transform: "rotate(20deg)",
                                          boxShadow: "0 2px 10px rgba(219,112,147,0.42)"
                                        }
                                      }
                                    ),
                                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                                      "div",
                                      {
                                        style: {
                                          position: "absolute",
                                          width: 18,
                                          height: 18,
                                          borderRadius: "50%",
                                          background: "radial-gradient(circle, rgba(255,230,240,1) 0%, rgba(255,145,175,0.9) 100%)",
                                          left: "50%",
                                          top: "50%",
                                          transform: "translate(-50%, -50%)",
                                          boxShadow: "0 0 14px rgba(255,145,175,0.65)",
                                          zIndex: 2
                                        }
                                      }
                                    )
                                  ] })
                                }
                              )
                            ]
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs(
                          "div",
                          {
                            style: {
                              width: 200,
                              height: 200,
                              marginTop: 4,
                              marginLeft: 10,
                              background: "linear-gradient(155deg, oklch(0.93 0.052 340) 0%, oklch(0.87 0.082 340) 42%, oklch(0.84 0.093 310) 100%)",
                              borderRadius: "4px 4px 18px 18px",
                              boxShadow: "0 14px 44px rgba(219,112,147,0.38), 0 4px 18px rgba(255,182,193,0.22), inset 0 1px 0 rgba(255,255,255,0.72)",
                              position: "relative",
                              overflow: "hidden"
                            },
                            children: [
                              /* @__PURE__ */ jsxRuntimeExports.jsx(
                                "div",
                                {
                                  style: {
                                    position: "absolute",
                                    left: "50%",
                                    top: 0,
                                    bottom: 0,
                                    width: 28,
                                    transform: "translateX(-50%)",
                                    background: "linear-gradient(180deg, rgba(255,255,255,0.78) 0%, rgba(255,200,220,0.88) 50%, rgba(255,255,255,0.74) 100%)",
                                    boxShadow: "0 0 12px rgba(255,150,180,0.38)"
                                  }
                                }
                              ),
                              /* @__PURE__ */ jsxRuntimeExports.jsx(
                                "div",
                                {
                                  style: {
                                    position: "absolute",
                                    top: "50%",
                                    left: 0,
                                    right: 0,
                                    height: 28,
                                    transform: "translateY(-50%)",
                                    background: "linear-gradient(90deg, rgba(255,255,255,0.78) 0%, rgba(255,200,220,0.88) 50%, rgba(255,255,255,0.74) 100%)",
                                    boxShadow: "0 0 12px rgba(255,150,180,0.38)"
                                  }
                                }
                              ),
                              /* @__PURE__ */ jsxRuntimeExports.jsx(
                                motion.div,
                                {
                                  className: "absolute inset-0",
                                  animate: {
                                    opacity: internalPhase === "open" || internalPhase === "burst" ? [0.28, 1, 0.65] : 0
                                  },
                                  transition: {
                                    duration: 0.85,
                                    repeat: internalPhase === "open" ? Number.POSITIVE_INFINITY : 0,
                                    ease: "easeInOut"
                                  },
                                  style: {
                                    background: "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(255,240,248,0.97) 0%, rgba(255,220,235,0.72) 55%, transparent 100%)"
                                  }
                                }
                              )
                            ]
                          }
                        )
                      ] })
                    ]
                  }
                ),
                burstActive && BURST_PETALS.map((p) => {
                  const rad = p.angle * Math.PI / 180;
                  const tx = Math.cos(rad) * p.dist;
                  const ty = Math.sin(rad) * p.dist;
                  return /* @__PURE__ */ jsxRuntimeExports.jsx(
                    motion.div,
                    {
                      className: "absolute text-2xl pointer-events-none select-none",
                      style: {
                        left: "50%",
                        top: "40%",
                        marginLeft: -14,
                        marginTop: -14
                      },
                      initial: { x: 0, y: 0, opacity: 1, scale: 0.45, rotate: 0 },
                      animate: {
                        x: tx,
                        y: ty,
                        opacity: 0,
                        scale: [0.45, 1.5, 0.75],
                        rotate: p.angle + 200
                      },
                      transition: {
                        duration: 1.9,
                        delay: p.delay,
                        ease: [0.2, 0.8, 0.35, 1]
                      },
                      children: p.emoji
                    },
                    p.id
                  );
                })
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.button,
          {
            type: "button",
            "data-ocid": "opening.skip_button",
            className: "fixed bottom-8 right-8 z-50 px-5 py-2.5 rounded-full text-sm tracking-wide",
            initial: { opacity: 0 },
            animate: { opacity: 0.7 },
            whileHover: { opacity: 1, scale: 1.06 },
            transition: { delay: 1.8, duration: 0.7 },
            onClick: handleSkip,
            style: {
              background: "rgba(255,255,255,0.62)",
              backdropFilter: "blur(14px)",
              border: "1px solid rgba(255,183,197,0.52)",
              color: "oklch(0.46 0.14 340)",
              boxShadow: "0 4px 22px rgba(219,112,147,0.22), 0 0 14px rgba(255,182,193,0.15)",
              fontFamily: "var(--font-body)",
              cursor: "pointer"
            },
            children: "Skip intro →"
          }
        )
      ]
    }
  );
}
export {
  OpeningStage,
  OpeningStage as default
};
