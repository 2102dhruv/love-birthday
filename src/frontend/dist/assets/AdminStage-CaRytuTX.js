import { r as reactExports, j as jsxRuntimeExports, m as motion, A as AnimatePresence } from "./index-CtTa7k0i.js";
import { b as useCheckPassword, u as useMemories, c as useUpdateCaption, d as useUpdateFinale } from "./useBackend-DfRvJL0k.js";
const MEMORY_THEME_LABELS = {
  "flower-garden": "🌸 Dreamy Flower Garden",
  "sunset-sky": "🌅 Romantic Sunset Sky",
  scrapbook: "📖 Scrapbook Fantasy",
  "birthday-gift": "🎁 Luxury Birthday Gift",
  "lavender-fantasy": "💜 Lavender Fantasy World",
  "romantic-finale": "❤️ Romantic Finale"
};
const DEMO_MEMORIES = [
  {
    id: 1n,
    theme: "flower-garden",
    displayOrder: 1n,
    caption: "The day we walked through cherry blossoms and you laughed like the world had no worries... 🌸"
  },
  {
    id: 2n,
    theme: "sunset-sky",
    displayOrder: 2n,
    caption: "Every sunset we watched together painted my heart in the warmest colors 🌅"
  },
  {
    id: 3n,
    theme: "scrapbook",
    displayOrder: 3n,
    caption: "All our little moments, tucked safely into the pages of my heart 📖"
  },
  {
    id: 4n,
    theme: "birthday-gift",
    displayOrder: 4n,
    caption: "Every day with you is the most beautiful gift I've ever received 🎁"
  },
  {
    id: 5n,
    theme: "lavender-fantasy",
    displayOrder: 5n,
    caption: "In a world of lavender dreams, I found the most magical person — you 💜"
  },
  {
    id: 6n,
    theme: "romantic-finale",
    displayOrder: 6n,
    caption: "And so our story continues... the most beautiful love story ever written ❤️"
  }
];
const DEMO_LOVE_LETTER = `My dearest love,

Every single day I wake up grateful that you walked into my life. Your smile is my sunrise, your laughter my favorite melody, and your love — my greatest adventure.

On your birthday, I want you to know that you are the most precious thing in my universe. Every moment with you is a memory I will treasure forever.

Happy Birthday, my love. ❤️`;
function AdminStage({ onBack }) {
  const [view, setView] = reactExports.useState("login");
  const [password, setPassword] = reactExports.useState("");
  const [adminPassword, setAdminPassword] = reactExports.useState("");
  const [loginError, setLoginError] = reactExports.useState(false);
  const [captions, setCaptions] = reactExports.useState({});
  const [loveLetter, setLoveLetter] = reactExports.useState("");
  const [saveStates, setSaveStates] = reactExports.useState({});
  const inputRef = reactExports.useRef(null);
  const checkPassword = useCheckPassword();
  const { data: memories } = useMemories();
  const updateCaption = useUpdateCaption();
  const updateFinale = useUpdateFinale();
  const displayMemories = memories && memories.length > 0 ? memories : DEMO_MEMORIES;
  reactExports.useEffect(() => {
    if (displayMemories) {
      const initial = {};
      for (const m of displayMemories) {
        initial[String(m.id)] = m.caption;
      }
      setCaptions(initial);
    }
  }, [displayMemories]);
  reactExports.useEffect(() => {
    setLoveLetter(DEMO_LOVE_LETTER);
  }, []);
  reactExports.useEffect(() => {
    if (view === "login" && inputRef.current) {
      setTimeout(() => {
        var _a;
        return (_a = inputRef.current) == null ? void 0 : _a.focus();
      }, 400);
    }
  }, [view]);
  async function handleLogin(e) {
    e.preventDefault();
    setLoginError(false);
    try {
      const ok = await checkPassword.mutateAsync(password);
      if (ok) {
        setAdminPassword(password);
        setView("dashboard");
      } else {
        setLoginError(true);
        setPassword("");
      }
    } catch {
      setLoginError(true);
      setPassword("");
    }
  }
  async function handleSaveCaption(memory) {
    const key = `caption-${String(memory.id)}`;
    setSaveStates((s) => ({ ...s, [key]: "saving" }));
    try {
      await updateCaption.mutateAsync({
        sceneId: memory.id,
        caption: captions[String(memory.id)] ?? "",
        password: adminPassword
      });
      setSaveStates((s) => ({ ...s, [key]: "success" }));
      setTimeout(() => setSaveStates((s) => ({ ...s, [key]: "idle" })), 3e3);
    } catch {
      setSaveStates((s) => ({ ...s, [key]: "error" }));
      setTimeout(() => setSaveStates((s) => ({ ...s, [key]: "idle" })), 3e3);
    }
  }
  async function handleSaveFinale() {
    const key = "finale";
    setSaveStates((s) => ({ ...s, [key]: "saving" }));
    try {
      await updateFinale.mutateAsync({ loveLetter, password: adminPassword });
      setSaveStates((s) => ({ ...s, [key]: "success" }));
      setTimeout(() => setSaveStates((s) => ({ ...s, [key]: "idle" })), 3e3);
    } catch {
      setSaveStates((s) => ({ ...s, [key]: "error" }));
      setTimeout(() => setSaveStates((s) => ({ ...s, [key]: "idle" })), 3e3);
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "min-h-screen relative overflow-hidden",
      style: {
        background: "linear-gradient(135deg, oklch(0.97 0.018 350) 0%, oklch(0.95 0.022 310) 30%, oklch(0.96 0.016 280) 60%, oklch(0.97 0.014 30) 100%)"
      },
      "data-ocid": "admin.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "fixed inset-0 pointer-events-none overflow-hidden",
            "aria-hidden": "true",
            children: PETAL_POSITIONS.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.div,
              {
                className: "absolute text-2xl select-none",
                style: {
                  left: `${p.x}%`,
                  top: `-${p.startY}%`,
                  opacity: p.opacity
                },
                animate: {
                  y: ["0vh", "115vh"],
                  x: ["0px", `${p.drift}px`],
                  rotate: [0, 360]
                },
                transition: {
                  duration: p.dur,
                  repeat: Number.POSITIVE_INFINITY,
                  ease: "linear",
                  delay: p.delay
                },
                children: p.emoji
              },
              p.id
            ))
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { mode: "wait", children: view === "login" ? /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            initial: { opacity: 0, scale: 0.94 },
            animate: { opacity: 1, scale: 1 },
            exit: { opacity: 0, scale: 0.96, filter: "blur(8px)" },
            transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] },
            className: "min-h-screen flex items-center justify-center p-6",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full max-w-md", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
              motion.div,
              {
                className: "card-romantic p-10 relative overflow-hidden",
                initial: { y: 30, opacity: 0 },
                animate: { y: 0, opacity: 1 },
                transition: { delay: 0.1, duration: 0.7 },
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: "absolute inset-x-0 top-0 h-1 rounded-t-3xl",
                      style: {
                        background: "linear-gradient(90deg, oklch(0.75 0.18 340), oklch(0.82 0.14 290), oklch(0.78 0.16 30), oklch(0.75 0.18 340))"
                      }
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mb-8", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      motion.div,
                      {
                        className: "text-5xl mb-4",
                        animate: { rotate: [-5, 5, -5] },
                        transition: {
                          duration: 3,
                          repeat: Number.POSITIVE_INFINITY,
                          ease: "easeInOut"
                        },
                        children: "🔐"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "h1",
                      {
                        className: "font-display text-3xl font-semibold mb-2 animate-text-glow",
                        style: { color: "oklch(0.42 0.14 340)" },
                        children: "Admin Sanctuary"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "p",
                      {
                        className: "font-body text-sm",
                        style: { color: "oklch(0.55 0.08 340)" },
                        children: "Enter the secret password to manage your love story 🌸"
                      }
                    )
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleLogin, className: "space-y-5", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "input",
                      {
                        ref: inputRef,
                        type: "password",
                        value: password,
                        onChange: (e) => {
                          setPassword(e.target.value);
                          setLoginError(false);
                        },
                        placeholder: "Your secret password…",
                        className: "w-full px-5 py-4 rounded-2xl text-base font-body outline-none transition-smooth",
                        style: {
                          background: "rgba(255,240,248,0.8)",
                          border: loginError ? "2px solid oklch(0.65 0.18 25)" : "2px solid oklch(0.88 0.06 340)",
                          color: "oklch(0.3 0.06 340)",
                          boxShadow: loginError ? "0 0 20px rgba(255,120,120,0.25), inset 0 1px 0 rgba(255,255,255,0.8)" : "0 0 20px rgba(219,112,147,0.15), inset 0 1px 0 rgba(255,255,255,0.8)"
                        },
                        "data-ocid": "admin.password_input"
                      }
                    ) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: loginError && /* @__PURE__ */ jsxRuntimeExports.jsx(
                      motion.p,
                      {
                        initial: { opacity: 0, y: -8 },
                        animate: { opacity: 1, y: 0 },
                        exit: { opacity: 0, y: -8 },
                        className: "text-center text-sm font-body px-3 py-2 rounded-xl",
                        style: {
                          color: "oklch(0.55 0.18 25)",
                          background: "rgba(255,200,200,0.3)"
                        },
                        "data-ocid": "admin.login_error_state",
                        children: "Hmmm… incorrect password, my love 🥺❤️"
                      }
                    ) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      motion.button,
                      {
                        type: "submit",
                        className: "w-full py-4 rounded-2xl font-display text-lg font-semibold relative overflow-hidden transition-smooth",
                        style: {
                          background: "linear-gradient(135deg, oklch(0.65 0.18 340), oklch(0.7 0.16 310))",
                          color: "oklch(0.98 0.005 340)",
                          boxShadow: "0 8px 30px rgba(219,112,147,0.35), 0 2px 8px rgba(255,182,193,0.2)"
                        },
                        whileHover: {
                          scale: 1.02,
                          boxShadow: "0 12px 40px rgba(219,112,147,0.5)"
                        },
                        whileTap: { scale: 0.98 },
                        "data-ocid": "admin.login_submit_button",
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "relative z-10", children: "Enter Admin ✨" }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 animate-shimmer" })
                        ]
                      }
                    )
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-6 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      onClick: onBack,
                      className: "font-body text-sm transition-smooth hover:opacity-80",
                      style: { color: "oklch(0.6 0.1 340)" },
                      "data-ocid": "admin.back_to_experience_button",
                      children: "← Back to the Experience ❤️"
                    }
                  ) })
                ]
              }
            ) })
          },
          "login"
        ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            initial: { opacity: 0, y: 20 },
            animate: { opacity: 1, y: 0 },
            exit: { opacity: 0, y: -20 },
            transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] },
            className: "min-h-screen py-12 px-4",
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-3xl mx-auto space-y-8", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                motion.div,
                {
                  className: "text-center",
                  initial: { opacity: 0, y: -20 },
                  animate: { opacity: 1, y: 0 },
                  transition: { delay: 0.1 },
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "h1",
                      {
                        className: "font-display text-4xl font-semibold mb-2 animate-text-glow",
                        style: { color: "oklch(0.42 0.14 340)" },
                        children: "Admin Sanctuary 🌸"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "p",
                      {
                        className: "font-body",
                        style: { color: "oklch(0.55 0.08 340)" },
                        children: "Craft every word with love — she'll feel every single one ❤️"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "button",
                      {
                        type: "button",
                        onClick: onBack,
                        className: "mt-3 font-body text-sm transition-smooth hover:opacity-70",
                        style: { color: "oklch(0.6 0.1 340)" },
                        "data-ocid": "admin.back_button",
                        children: "← Back to the Experience ❤️"
                      }
                    )
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                motion.div,
                {
                  className: "card-romantic p-8 relative overflow-hidden",
                  initial: { opacity: 0, y: 20 },
                  animate: { opacity: 1, y: 0 },
                  transition: { delay: 0.2 },
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "div",
                      {
                        className: "absolute inset-x-0 top-0 h-1 rounded-t-3xl",
                        style: {
                          background: "linear-gradient(90deg, oklch(0.75 0.18 340), oklch(0.82 0.14 290), oklch(0.78 0.16 30), oklch(0.75 0.18 340))"
                        }
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "h2",
                      {
                        className: "font-display text-2xl font-semibold mb-1",
                        style: { color: "oklch(0.42 0.14 340)" },
                        children: "Memory Captions ✨"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "p",
                      {
                        className: "font-body text-sm mb-6",
                        style: { color: "oklch(0.58 0.08 340)" },
                        children: "Edit the caption for each magical memory world"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-6", children: displayMemories.map((memory, idx) => {
                      const key = `caption-${String(memory.id)}`;
                      const state = saveStates[key] ?? "idle";
                      return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        motion.div,
                        {
                          className: "space-y-2",
                          initial: { opacity: 0, x: -10 },
                          animate: { opacity: 1, x: 0 },
                          transition: { delay: 0.3 + idx * 0.07 },
                          "data-ocid": `admin.memory_caption.item.${idx + 1}`,
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(
                              "label",
                              {
                                htmlFor: `caption-${memory.id}`,
                                className: "font-display text-base font-medium block",
                                style: { color: "oklch(0.45 0.12 340)" },
                                children: MEMORY_THEME_LABELS[memory.theme] ?? memory.theme
                              }
                            ),
                            /* @__PURE__ */ jsxRuntimeExports.jsx(
                              "textarea",
                              {
                                id: `caption-${memory.id}`,
                                value: captions[String(memory.id)] ?? "",
                                onChange: (e) => setCaptions((c) => ({
                                  ...c,
                                  [String(memory.id)]: e.target.value
                                })),
                                rows: 3,
                                className: "w-full px-4 py-3 rounded-2xl font-body text-sm resize-none outline-none transition-smooth",
                                style: {
                                  background: "rgba(255,240,248,0.7)",
                                  border: "1.5px solid oklch(0.88 0.06 340)",
                                  color: "oklch(0.3 0.06 340)",
                                  boxShadow: "inset 0 1px 0 rgba(255,255,255,0.8), 0 0 12px rgba(219,112,147,0.08)"
                                },
                                "data-ocid": `admin.memory_caption_textarea.${idx + 1}`
                              }
                            ),
                            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
                              /* @__PURE__ */ jsxRuntimeExports.jsx(
                                motion.button,
                                {
                                  type: "button",
                                  onClick: () => handleSaveCaption(memory),
                                  disabled: state === "saving",
                                  className: "px-5 py-2 rounded-xl font-body text-sm font-medium transition-smooth",
                                  style: {
                                    background: state === "success" ? "linear-gradient(135deg, oklch(0.65 0.15 145), oklch(0.7 0.13 155))" : state === "error" ? "linear-gradient(135deg, oklch(0.65 0.18 25), oklch(0.68 0.15 15))" : "linear-gradient(135deg, oklch(0.68 0.16 340), oklch(0.72 0.14 310))",
                                    color: "oklch(0.98 0.005 0)",
                                    opacity: state === "saving" ? 0.7 : 1,
                                    boxShadow: state === "success" ? "0 4px 16px rgba(100,200,120,0.3)" : state === "error" ? "0 4px 16px rgba(255,100,100,0.3)" : "0 4px 16px rgba(219,112,147,0.25)"
                                  },
                                  whileHover: {
                                    scale: state === "saving" ? 1 : 1.03
                                  },
                                  whileTap: { scale: 0.97 },
                                  "data-ocid": `admin.save_caption_button.${idx + 1}`,
                                  children: state === "saving" ? "Saving…" : state === "success" ? "✓ Saved" : state === "error" ? "✗ Error" : "Save Caption"
                                }
                              ),
                              /* @__PURE__ */ jsxRuntimeExports.jsxs(AnimatePresence, { children: [
                                state === "success" && /* @__PURE__ */ jsxRuntimeExports.jsx(
                                  motion.span,
                                  {
                                    initial: { opacity: 0, scale: 0.8 },
                                    animate: { opacity: 1, scale: 1 },
                                    exit: { opacity: 0, scale: 0.8 },
                                    className: "font-body text-sm",
                                    style: { color: "oklch(0.5 0.14 145)" },
                                    "data-ocid": `admin.caption_success_state.${idx + 1}`,
                                    children: "✓ Saved beautifully ❤️"
                                  }
                                ),
                                state === "error" && /* @__PURE__ */ jsxRuntimeExports.jsx(
                                  motion.span,
                                  {
                                    initial: { opacity: 0, scale: 0.8 },
                                    animate: { opacity: 1, scale: 1 },
                                    exit: { opacity: 0, scale: 0.8 },
                                    className: "font-body text-sm",
                                    style: { color: "oklch(0.55 0.18 25)" },
                                    "data-ocid": `admin.caption_error_state.${idx + 1}`,
                                    children: "✗ Something went wrong, please try again"
                                  }
                                )
                              ] })
                            ] })
                          ]
                        },
                        String(memory.id)
                      );
                    }) })
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                motion.div,
                {
                  className: "card-romantic p-8 relative overflow-hidden",
                  initial: { opacity: 0, y: 20 },
                  animate: { opacity: 1, y: 0 },
                  transition: { delay: 0.4 },
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "div",
                      {
                        className: "absolute inset-x-0 top-0 h-1 rounded-t-3xl",
                        style: {
                          background: "linear-gradient(90deg, oklch(0.7 0.15 290), oklch(0.75 0.18 340), oklch(0.78 0.14 30), oklch(0.7 0.15 290))"
                        }
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "h2",
                      {
                        className: "font-display text-2xl font-semibold mb-1",
                        style: { color: "oklch(0.42 0.14 340)" },
                        children: "Final Love Letter 💌"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "p",
                      {
                        className: "font-body text-sm mb-5",
                        style: { color: "oklch(0.58 0.08 340)" },
                        children: "The most heartfelt words she'll read on her special day"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "textarea",
                      {
                        value: loveLetter,
                        onChange: (e) => setLoveLetter(e.target.value),
                        rows: 10,
                        className: "w-full px-5 py-4 rounded-2xl font-body text-sm resize-none outline-none transition-smooth mb-4",
                        style: {
                          background: "rgba(255,240,248,0.7)",
                          border: "1.5px solid oklch(0.88 0.06 340)",
                          color: "oklch(0.3 0.06 340)",
                          lineHeight: 1.9,
                          boxShadow: "inset 0 1px 0 rgba(255,255,255,0.8), 0 0 18px rgba(219,112,147,0.1)"
                        },
                        "data-ocid": "admin.love_letter_textarea"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        motion.button,
                        {
                          type: "button",
                          onClick: handleSaveFinale,
                          disabled: saveStates.finale === "saving",
                          className: "px-7 py-3 rounded-2xl font-display text-base font-semibold relative overflow-hidden transition-smooth",
                          style: {
                            background: saveStates.finale === "success" ? "linear-gradient(135deg, oklch(0.65 0.15 145), oklch(0.7 0.13 155))" : saveStates.finale === "error" ? "linear-gradient(135deg, oklch(0.65 0.18 25), oklch(0.68 0.15 15))" : "linear-gradient(135deg, oklch(0.65 0.18 340), oklch(0.7 0.16 310))",
                            color: "oklch(0.98 0.005 0)",
                            opacity: saveStates.finale === "saving" ? 0.7 : 1,
                            boxShadow: saveStates.finale === "success" ? "0 8px 28px rgba(100,200,120,0.35)" : saveStates.finale === "error" ? "0 8px 28px rgba(255,100,100,0.35)" : "0 8px 30px rgba(219,112,147,0.35)"
                          },
                          whileHover: {
                            scale: saveStates.finale === "saving" ? 1 : 1.02
                          },
                          whileTap: { scale: 0.98 },
                          "data-ocid": "admin.save_finale_button",
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "relative z-10", children: saveStates.finale === "saving" ? "Saving…" : saveStates.finale === "success" ? "✓ Saved" : saveStates.finale === "error" ? "✗ Error" : "Save Love Letter ❤️" }),
                            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 animate-shimmer" })
                          ]
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(AnimatePresence, { children: [
                        saveStates.finale === "success" && /* @__PURE__ */ jsxRuntimeExports.jsx(
                          motion.span,
                          {
                            initial: { opacity: 0, scale: 0.8 },
                            animate: { opacity: 1, scale: 1 },
                            exit: { opacity: 0, scale: 0.8 },
                            className: "font-body text-sm",
                            style: { color: "oklch(0.5 0.14 145)" },
                            "data-ocid": "admin.finale_success_state",
                            children: "✓ Saved beautifully ❤️"
                          }
                        ),
                        saveStates.finale === "error" && /* @__PURE__ */ jsxRuntimeExports.jsx(
                          motion.span,
                          {
                            initial: { opacity: 0, scale: 0.8 },
                            animate: { opacity: 1, scale: 1 },
                            exit: { opacity: 0, scale: 0.8 },
                            className: "font-body text-sm",
                            style: { color: "oklch(0.55 0.18 25)" },
                            "data-ocid": "admin.finale_error_state",
                            children: "✗ Something went wrong, please try again"
                          }
                        )
                      ] })
                    ] })
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                motion.div,
                {
                  className: "card-romantic p-8 relative overflow-hidden",
                  initial: { opacity: 0, y: 20 },
                  animate: { opacity: 1, y: 0 },
                  transition: { delay: 0.5 },
                  "data-ocid": "admin.media_upload_section",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "div",
                      {
                        className: "absolute inset-x-0 top-0 h-1 rounded-t-3xl",
                        style: {
                          background: "linear-gradient(90deg, oklch(0.78 0.14 30), oklch(0.82 0.16 50), oklch(0.78 0.14 30))"
                        }
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-4", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "div",
                        {
                          className: "flex-shrink-0 w-12 h-12 rounded-2xl flex items-center justify-center text-2xl",
                          style: { background: "rgba(255,230,240,0.8)" },
                          children: "📸"
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsxs(
                          "h2",
                          {
                            className: "font-display text-xl font-semibold mb-1",
                            style: { color: "oklch(0.42 0.14 340)" },
                            children: [
                              "Photos & Videos",
                              /* @__PURE__ */ jsxRuntimeExports.jsx(
                                "span",
                                {
                                  className: "ml-2 text-xs font-body px-2 py-0.5 rounded-full",
                                  style: {
                                    background: "oklch(0.92 0.06 50)",
                                    color: "oklch(0.55 0.12 50)"
                                  },
                                  children: "Coming Soon ✨"
                                }
                              )
                            ]
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs(
                          "p",
                          {
                            className: "font-body text-sm leading-relaxed",
                            style: { color: "oklch(0.58 0.08 340)" },
                            children: [
                              "Photo and video uploads for each memory scene will be available in the next magical update.",
                              /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
                              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: "oklch(0.65 0.1 340)" }, children: "For now, each memory world glows beautifully on its own — just like your love 🌸" })
                            ]
                          }
                        )
                      ] })
                    ] })
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                motion.p,
                {
                  className: "text-center font-body text-xs pb-8",
                  style: { color: "oklch(0.68 0.08 340)" },
                  initial: { opacity: 0 },
                  animate: { opacity: 1 },
                  transition: { delay: 0.6 },
                  children: "Made with pure love 🌸 Every word you write here she will treasure forever"
                }
              )
            ] })
          },
          "dashboard"
        ) })
      ]
    }
  );
}
const PETAL_POSITIONS = [
  {
    id: "p01",
    x: 5,
    startY: 10,
    drift: 30,
    dur: 12,
    delay: 0,
    opacity: 0.55,
    emoji: "🌸"
  },
  {
    id: "p02",
    x: 15,
    startY: 5,
    drift: -25,
    dur: 14,
    delay: 1.5,
    opacity: 0.45,
    emoji: "🌺"
  },
  {
    id: "p03",
    x: 28,
    startY: 8,
    drift: 20,
    dur: 11,
    delay: 3,
    opacity: 0.5,
    emoji: "🌸"
  },
  {
    id: "p04",
    x: 42,
    startY: 3,
    drift: -30,
    dur: 16,
    delay: 0.8,
    opacity: 0.4,
    emoji: "✨"
  },
  {
    id: "p05",
    x: 58,
    startY: 6,
    drift: 25,
    dur: 13,
    delay: 2.2,
    opacity: 0.5,
    emoji: "🌸"
  },
  {
    id: "p06",
    x: 70,
    startY: 4,
    drift: -20,
    dur: 10,
    delay: 4,
    opacity: 0.45,
    emoji: "💮"
  },
  {
    id: "p07",
    x: 82,
    startY: 9,
    drift: 35,
    dur: 15,
    delay: 1,
    opacity: 0.55,
    emoji: "🌸"
  },
  {
    id: "p08",
    x: 92,
    startY: 2,
    drift: -15,
    dur: 12,
    delay: 3.5,
    opacity: 0.4,
    emoji: "✨"
  },
  {
    id: "p09",
    x: 20,
    startY: 12,
    drift: 28,
    dur: 17,
    delay: 5,
    opacity: 0.35,
    emoji: "🌺"
  },
  {
    id: "p10",
    x: 50,
    startY: 7,
    drift: -22,
    dur: 14,
    delay: 2.8,
    opacity: 0.5,
    emoji: "🌸"
  },
  {
    id: "p11",
    x: 65,
    startY: 11,
    drift: 18,
    dur: 9,
    delay: 0.5,
    opacity: 0.45,
    emoji: "💫"
  },
  {
    id: "p12",
    x: 35,
    startY: 5,
    drift: -28,
    dur: 13,
    delay: 6,
    opacity: 0.38,
    emoji: "🌸"
  }
];
export {
  AdminStage
};
