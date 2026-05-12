import { FloatingElements } from "@/components/FloatingElements";
import { GlobalAtmosphere } from "@/components/GlobalAtmosphere";
import { ParticleSystem } from "@/components/ParticleSystem";
import type { AppStage } from "@/types";
import type { ReactNode } from "react";

interface Props {
  stage: AppStage;
  children: ReactNode;
  onAdminAccess?: () => void;
}

export function Layout({ stage, children, onAdminAccess }: Props) {
  return (
    <div
      className="relative min-h-screen w-full overflow-hidden"
      style={{ fontFamily: "var(--font-body)" }}
    >
      {/* Atmospheric layers */}
      <GlobalAtmosphere stage={stage} />
      <ParticleSystem stage={stage} />
      <FloatingElements stage={stage} />

      {/* Content layer */}
      <div className="relative z-20 min-h-screen">{children}</div>

      {/* Subtle admin access link — bottom-left corner */}
      {onAdminAccess && (
        <button
          type="button"
          onClick={onAdminAccess}
          className="fixed bottom-4 left-4 z-50 font-body text-xs transition-smooth opacity-20 hover:opacity-60 select-none"
          style={{ color: "oklch(0.45 0.08 340)", letterSpacing: "0.05em" }}
          aria-label="Admin access"
          data-ocid="admin.access_button"
        >
          Admin
        </button>
      )}
    </div>
  );
}
