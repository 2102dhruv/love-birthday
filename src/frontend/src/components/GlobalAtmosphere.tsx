import type { AppStage } from "@/types";
import { AnimatePresence, motion } from "motion/react";

const STAGE_GRADIENTS: Record<AppStage, string> = {
  admin:
    "radial-gradient(ellipse 100% 60% at 50% 0%, rgba(196,160,216,0.5) 0%, transparent 70%), linear-gradient(155deg, #fdf5ff 0%, #f8f0ff 50%, #fff0f8 100%)",
  opening:
    "radial-gradient(ellipse 120% 80% at 50% -10%, rgba(255,183,197,0.55) 0%, rgba(255,214,224,0.35) 40%, rgba(249,228,232,0.2) 70%, transparent 100%), radial-gradient(ellipse 80% 60% at 80% 60%, rgba(220,160,210,0.3) 0%, transparent 60%), linear-gradient(160deg, #fff5f8 0%, #fef0f8 35%, #f8f0ff 65%, #fff8f5 100%)",
  question:
    "radial-gradient(ellipse 110% 70% at 50% 0%, rgba(196,160,216,0.6) 0%, rgba(232,180,240,0.3) 40%, transparent 70%), radial-gradient(ellipse 70% 50% at 20% 80%, rgba(255,183,197,0.35) 0%, transparent 60%), linear-gradient(140deg, #fdf5ff 0%, #f8f0ff 40%, #fff0f8 70%, #fefcff 100%)",
  memories:
    "radial-gradient(ellipse 100% 60% at 50% -5%, rgba(255,183,197,0.5) 0%, rgba(255,214,160,0.25) 40%, transparent 70%), radial-gradient(ellipse 80% 60% at 90% 50%, rgba(160,200,232,0.3) 0%, transparent 60%), linear-gradient(155deg, #fff8f5 0%, #fff5f0 30%, #f8f5ff 60%, #f5faff 100%)",
  finale:
    "radial-gradient(ellipse 130% 90% at 50% -20%, rgba(255,183,197,0.65) 0%, rgba(255,200,220,0.4) 35%, rgba(212,168,232,0.2) 65%, transparent 100%), radial-gradient(ellipse 60% 40% at 10% 90%, rgba(255,210,160,0.3) 0%, transparent 50%), linear-gradient(150deg, #fff5f8 0%, #fef0f5 25%, #f8f0ff 55%, #fffaf5 100%)",
};

const STAGE_OVERLAYS: Record<AppStage, string> = {
  admin:
    "radial-gradient(ellipse 50% 40% at 50% 100%, rgba(196,160,216,0.35) 0%, transparent 70%)",
  opening:
    "radial-gradient(ellipse 60% 40% at 50% 90%, rgba(255,183,197,0.4) 0%, transparent 70%)",
  question:
    "radial-gradient(ellipse 50% 40% at 50% 100%, rgba(196,160,216,0.4) 0%, transparent 70%)",
  memories:
    "radial-gradient(ellipse 80% 50% at 50% 100%, rgba(255,183,197,0.3) 0%, transparent 70%)",
  finale:
    "radial-gradient(ellipse 70% 50% at 50% 100%, rgba(255,183,197,0.5) 0%, transparent 70%)",
};

interface Props {
  stage: AppStage;
}

export function GlobalAtmosphere({ stage }: Props) {
  return (
    <>
      {/* Base warm background */}
      <div className="fixed inset-0 z-0" style={{ background: "#fff5f8" }} />

      {/* Stage-based animated gradient */}
      <AnimatePresence mode="sync">
        <motion.div
          key={`${stage}-bg`}
          className="fixed inset-0 z-0"
          style={{ background: STAGE_GRADIENTS[stage] }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.8, ease: [0.25, 0.46, 0.45, 0.94] }}
        />
      </AnimatePresence>

      {/* Bottom glow overlay */}
      <AnimatePresence mode="sync">
        <motion.div
          key={`${stage}-overlay`}
          className="fixed inset-0 z-0 pointer-events-none"
          style={{ background: STAGE_OVERLAYS[stage] }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 2.2, ease: "easeInOut" }}
        />
      </AnimatePresence>

      {/* Subtle noise texture for depth */}
      <div
        className="fixed inset-0 z-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
          backgroundRepeat: "repeat",
          backgroundSize: "128px",
        }}
      />
    </>
  );
}
