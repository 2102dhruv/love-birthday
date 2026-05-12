import { r as reactExports, j as jsxRuntimeExports, m as motion, F as FloatingElements, A as AnimatePresence } from "./index-CtTa7k0i.js";
import { u as useAnimation } from "./use-animation-CrTkaJtn.js";
const HEART_PARTICLES = [
  { id: "hp-0", emoji: "❤️", left: 5, top: 12, delay: 0, dur: 4.2 },
  { id: "hp-1", emoji: "💕", left: 14, top: 68, delay: 0.7, dur: 3.8 },
  { id: "hp-2", emoji: "💖", left: 22, top: 35, delay: 1.3, dur: 5.1 },
  { id: "hp-3", emoji: "🩷", left: 33, top: 80, delay: 0.4, dur: 4.5 },
  { id: "hp-4", emoji: "💗", left: 45, top: 20, delay: 2, dur: 3.6 },
  { id: "hp-5", emoji: "❤️", left: 57, top: 55, delay: 1.1, dur: 4.9 },
  { id: "hp-6", emoji: "💕", left: 68, top: 10, delay: 0.3, dur: 4 },
  { id: "hp-7", emoji: "💖", left: 76, top: 75, delay: 1.8, dur: 5.3 },
  { id: "hp-8", emoji: "🩷", left: 85, top: 42, delay: 0.9, dur: 3.9 },
  { id: "hp-9", emoji: "💗", left: 92, top: 25, delay: 2.5, dur: 4.7 },
  { id: "hp-10", emoji: "✨", left: 10, top: 50, delay: 1.6, dur: 4.4 },
  { id: "hp-11", emoji: "💫", left: 39, top: 90, delay: 0.6, dur: 3.5 },
  { id: "hp-12", emoji: "🌸", left: 62, top: 30, delay: 2.2, dur: 5 },
  { id: "hp-13", emoji: "✨", left: 80, top: 60, delay: 1.4, dur: 4.3 },
  { id: "hp-14", emoji: "💫", left: 50, top: 5, delay: 0.8, dur: 4.8 }
];
const SUCCESS_BURSTS = [
  { id: "sb-0", emoji: "🌸", x: -180, y: -200, delay: 0 },
  { id: "sb-1", emoji: "✨", x: 220, y: -160, delay: 0.05 },
  { id: "sb-2", emoji: "💖", x: -260, y: -80, delay: 0.1 },
  { id: "sb-3", emoji: "💕", x: 300, y: -60, delay: 0.08 },
  { id: "sb-4", emoji: "🌺", x: -140, y: 160, delay: 0.12 },
  { id: "sb-5", emoji: "💫", x: 180, y: 200, delay: 0.06 },
  { id: "sb-6", emoji: "🩷", x: -320, y: 30, delay: 0.15 },
  { id: "sb-7", emoji: "🌷", x: 280, y: 130, delay: 0.09 },
  { id: "sb-8", emoji: "✨", x: 60, y: -280, delay: 0.03 },
  { id: "sb-9", emoji: "💖", x: -60, y: 280, delay: 0.14 },
  { id: "sb-10", emoji: "🌸", x: 120, y: -240, delay: 0.11 },
  { id: "sb-11", emoji: "💕", x: -200, y: 220, delay: 0.07 }
];
function QuestionStage({ onUnlock }) {
  const [answer, setAnswer] = reactExports.useState("");
  const [status, setStatus] = reactExports.useState("idle");
  const [showWrongMsg, setShowWrongMsg] = reactExports.useState(false);
  const [showBurst, setShowBurst] = reactExports.useState(false);
  const inputControls = useAnimation();
  const inputRef = reactExports.useRef(null);
  const handleWrong = () => {
    setStatus("wrong");
    setShowWrongMsg(true);
    inputControls.start({
      x: [0, -14, 14, -10, 10, -6, 6, 0],
      transition: { duration: 0.5, ease: "easeInOut" }
    });
    setTimeout(() => {
      var _a;
      setShowWrongMsg(false);
      setAnswer("");
      setStatus("idle");
      (_a = inputRef.current) == null ? void 0 : _a.focus();
    }, 2200);
  };
  const handleSubmit = () => {
    const trimmed = answer.trim().toLowerCase();
    if (trimmed === "dodo") {
      setStatus("success");
      setShowBurst(true);
      setTimeout(() => {
        onUnlock();
      }, 2200);
    } else {
      handleWrong();
    }
  };
  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleSubmit();
  };
  reactExports.useEffect(() => {
    const t = setTimeout(() => {
      var _a;
      return (_a = inputRef.current) == null ? void 0 : _a.focus();
    }, 800);
    return () => clearTimeout(t);
  }, []);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "relative min-h-screen flex items-center justify-center overflow-hidden",
      "data-ocid": "question.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            className: "absolute inset-0 z-0",
            animate: {
              background: [
                "radial-gradient(ellipse at 30% 40%, oklch(0.92 0.06 340) 0%, oklch(0.90 0.05 290) 35%, oklch(0.95 0.04 260) 70%, oklch(0.93 0.05 350) 100%)",
                "radial-gradient(ellipse at 70% 60%, oklch(0.93 0.07 350) 0%, oklch(0.91 0.06 310) 35%, oklch(0.94 0.05 270) 70%, oklch(0.90 0.06 340) 100%)",
                "radial-gradient(ellipse at 50% 30%, oklch(0.94 0.06 330) 0%, oklch(0.92 0.05 280) 35%, oklch(0.93 0.04 350) 70%, oklch(0.91 0.07 300) 100%)",
                "radial-gradient(ellipse at 30% 40%, oklch(0.92 0.06 340) 0%, oklch(0.90 0.05 290) 35%, oklch(0.95 0.04 260) 70%, oklch(0.93 0.05 350) 100%)"
              ]
            },
            transition: {
              duration: 12,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut"
            }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            className: "absolute inset-0 z-0 pointer-events-none",
            style: {
              background: "radial-gradient(ellipse 60% 70% at 50% 50%, oklch(0.98 0.04 340 / 0.55) 0%, transparent 70%)"
            },
            animate: { opacity: [0.5, 1, 0.5] },
            transition: {
              duration: 4,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut"
            }
          }
        ),
        HEART_PARTICLES.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            className: "absolute pointer-events-none select-none z-10",
            style: {
              left: `${p.left}%`,
              top: `${p.top}%`,
              fontSize: "clamp(16px, 2vw, 24px)",
              filter: "drop-shadow(0 0 8px oklch(0.75 0.2 340 / 0.7))"
            },
            animate: {
              y: [0, -18, 0, 14, 0],
              opacity: [0.4, 0.85, 0.5, 0.9, 0.4],
              scale: [1, 1.15, 0.95, 1.1, 1],
              rotate: [-5, 5, -3, 7, -5]
            },
            transition: {
              duration: p.dur,
              delay: p.delay,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut"
            },
            children: p.emoji
          },
          p.id
        )),
        /* @__PURE__ */ jsxRuntimeExports.jsx(FloatingElements, { stage: "question" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { mode: "wait", children: status !== "success" && /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            className: "relative z-20 mx-4",
            initial: { opacity: 0, scale: 0.88, y: 40 },
            animate: { opacity: 1, scale: 1, y: 0 },
            exit: { opacity: 0, scale: 1.08, y: -60 },
            transition: { duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94] },
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "relative rounded-3xl p-10 max-w-lg w-full",
                style: {
                  background: "linear-gradient(145deg, oklch(0.98 0.025 340 / 0.75) 0%, oklch(0.97 0.03 300 / 0.65) 50%, oklch(0.98 0.02 260 / 0.70) 100%)",
                  backdropFilter: "blur(28px) saturate(1.4)",
                  WebkitBackdropFilter: "blur(28px) saturate(1.4)",
                  boxShadow: "0 8px 64px oklch(0.65 0.18 340 / 0.25), 0 2px 20px oklch(0.7 0.15 300 / 0.18), inset 0 1px 0 oklch(1 0 0 / 0.6)",
                  border: "1px solid oklch(0.98 0.03 340 / 0.55)"
                },
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: "absolute inset-0 rounded-3xl pointer-events-none",
                      style: {
                        background: "radial-gradient(ellipse at 50% 0%, oklch(0.98 0.06 340 / 0.35) 0%, transparent 60%)"
                      }
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    motion.div,
                    {
                      className: "text-center text-4xl mb-4",
                      animate: { scale: [1, 1.12, 1], rotate: [-3, 3, -3] },
                      transition: {
                        duration: 3.5,
                        repeat: Number.POSITIVE_INFINITY,
                        ease: "easeInOut"
                      },
                      children: "🌸"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "h2",
                    {
                      className: "text-center font-display text-2xl leading-snug mb-8",
                      style: {
                        color: "oklch(0.35 0.08 340)",
                        fontWeight: 600,
                        letterSpacing: "-0.01em",
                        textShadow: "0 1px 16px oklch(0.75 0.2 340 / 0.25)"
                      },
                      children: [
                        "What do you call me…",
                        " ",
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "span",
                          {
                            style: {
                              fontStyle: "italic",
                              color: "oklch(0.45 0.14 330)"
                            },
                            children: "and what do I call you in return?"
                          }
                        )
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { animate: inputControls, className: "mb-5", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      motion.input,
                      {
                        ref: inputRef,
                        type: "text",
                        value: answer,
                        onChange: (e) => setAnswer(e.target.value),
                        onKeyDown: handleKeyDown,
                        placeholder: "✨ Our secret name…",
                        disabled: status !== "idle",
                        className: "w-full rounded-2xl px-6 py-4 text-center font-display text-lg outline-none transition-all duration-300",
                        style: {
                          background: "oklch(0.99 0.01 340 / 0.7)",
                          backdropFilter: "blur(12px)",
                          border: status === "wrong" ? "2px solid oklch(0.65 0.2 15)" : "2px solid oklch(0.85 0.08 340 / 0.7)",
                          color: "oklch(0.3 0.06 340)",
                          boxShadow: status === "wrong" ? "0 0 24px oklch(0.65 0.2 15 / 0.35), inset 0 0 12px oklch(0.9 0.08 15 / 0.2)" : "0 0 24px oklch(0.75 0.18 340 / 0.28), inset 0 0 12px oklch(0.95 0.06 340 / 0.15)"
                        },
                        "data-ocid": "question.input",
                        whileFocus: { scale: 1.015 },
                        transition: { duration: 0.2 }
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      motion.div,
                      {
                        className: "absolute inset-0 rounded-2xl pointer-events-none",
                        animate: { opacity: [0.3, 0.7, 0.3] },
                        transition: {
                          duration: 2.5,
                          repeat: Number.POSITIVE_INFINITY
                        },
                        style: {
                          boxShadow: "0 0 30px oklch(0.72 0.2 340 / 0.3)"
                        }
                      }
                    )
                  ] }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: showWrongMsg && /* @__PURE__ */ jsxRuntimeExports.jsx(
                    motion.p,
                    {
                      initial: { opacity: 0, y: -10 },
                      animate: { opacity: 1, y: 0 },
                      exit: { opacity: 0, y: 10 },
                      transition: { duration: 0.35 },
                      className: "text-center font-display italic text-base mb-4",
                      style: { color: "oklch(0.5 0.16 15)", fontWeight: 500 },
                      "data-ocid": "question.error_state",
                      children: "Hmmm… my baby forgot our secret name 🥺❤️"
                    }
                  ) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    motion.button,
                    {
                      type: "button",
                      onClick: handleSubmit,
                      disabled: status !== "idle" || answer.trim().length === 0,
                      className: "relative w-full rounded-full py-4 px-8 font-display text-lg overflow-hidden transition-all duration-300",
                      style: {
                        background: "linear-gradient(135deg, oklch(0.62 0.18 340) 0%, oklch(0.55 0.2 310) 50%, oklch(0.60 0.17 350) 100%)",
                        color: "oklch(0.98 0.01 50)",
                        fontWeight: 600,
                        boxShadow: "0 6px 32px oklch(0.55 0.2 340 / 0.45), 0 2px 8px oklch(0.6 0.15 310 / 0.3)",
                        border: "1px solid oklch(0.75 0.12 340 / 0.5)",
                        letterSpacing: "0.02em"
                      },
                      whileHover: { scale: 1.025, y: -2 },
                      whileTap: { scale: 0.97 },
                      "data-ocid": "question.submit_button",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          motion.div,
                          {
                            className: "absolute inset-0 rounded-full pointer-events-none",
                            animate: { x: ["-120%", "120%"] },
                            transition: {
                              duration: 2.4,
                              repeat: Number.POSITIVE_INFINITY,
                              ease: "linear",
                              repeatDelay: 1.2
                            },
                            style: {
                              background: "linear-gradient(90deg, transparent 0%, oklch(1 0 0 / 0.3) 50%, transparent 100%)",
                              width: "60%"
                            }
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "relative z-10", children: "Unlock Our Story ❤️" })
                      ]
                    }
                  )
                ]
              }
            )
          },
          "question-card"
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: showBurst && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            className: "fixed inset-0 z-30 flex items-center justify-center pointer-events-none",
            initial: { opacity: 0 },
            animate: { opacity: 1 },
            exit: { opacity: 0 },
            transition: { duration: 0.4 },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                motion.div,
                {
                  className: "absolute inset-0",
                  initial: { opacity: 0 },
                  animate: { opacity: [0, 0.7, 0.5, 0] },
                  transition: { duration: 1.8, ease: "easeInOut" },
                  style: {
                    background: "radial-gradient(ellipse at center, oklch(0.92 0.12 340) 0%, oklch(0.95 0.08 310 / 0.8) 40%, transparent 70%)"
                  }
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                motion.div,
                {
                  className: "relative z-10 text-center",
                  initial: { opacity: 0, scale: 0.7 },
                  animate: { opacity: 1, scale: 1 },
                  transition: {
                    duration: 0.6,
                    delay: 0.3,
                    ease: [0.25, 0.46, 0.45, 0.94]
                  },
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "p",
                    {
                      className: "font-display text-3xl",
                      style: {
                        color: "oklch(0.38 0.1 340)",
                        textShadow: "0 0 32px oklch(0.75 0.2 340 / 0.8)",
                        fontWeight: 700,
                        fontStyle: "italic"
                      },
                      children: "That’s our magic word… 💕"
                    }
                  )
                }
              ),
              SUCCESS_BURSTS.map((burst) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                motion.div,
                {
                  className: "absolute pointer-events-none select-none",
                  style: {
                    fontSize: "clamp(24px, 3vw, 36px)",
                    filter: "drop-shadow(0 0 12px oklch(0.75 0.22 340 / 0.9))"
                  },
                  initial: { opacity: 0, x: 0, y: 0, scale: 0 },
                  animate: {
                    opacity: [0, 1, 0.9, 0],
                    x: burst.x,
                    y: burst.y,
                    scale: [0, 1.4, 1, 0.6],
                    rotate: [0, 180, 360]
                  },
                  transition: {
                    duration: 1.6,
                    delay: burst.delay,
                    ease: "easeOut"
                  },
                  children: burst.emoji
                },
                burst.id
              ))
            ]
          },
          "burst-overlay"
        ) })
      ]
    }
  );
}
export {
  QuestionStage
};
