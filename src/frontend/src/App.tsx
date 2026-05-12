import { Layout } from "@/components/Layout";
import type { AppStage } from "@/types";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Suspense, lazy, useEffect, useState } from "react";

const OpeningStage = lazy(() =>
  import("@/pages/OpeningStage").then((m) => ({ default: m.OpeningStage })),
);
const QuestionStage = lazy(() =>
  import("@/pages/QuestionStage").then((m) => ({ default: m.QuestionStage })),
);
const MemoriesStage = lazy(() =>
  import("@/pages/MemoriesStage").then((m) => ({ default: m.MemoriesStage })),
);
const FinaleStage = lazy(() =>
  import("@/pages/FinaleStage").then((m) => ({ default: m.FinaleStage })),
);
const AdminStage = lazy(() =>
  import("@/pages/AdminStage").then((m) => ({ default: m.AdminStage })),
);

const queryClient = new QueryClient({
  defaultOptions: {
    queries: { retry: 1, staleTime: 30_000 },
  },
});

function AppContent() {
  const [stage, setStage] = useState<AppStage>("opening");

  // Secret key combo: Ctrl+Shift+A to open admin
  useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      if (e.ctrlKey && e.shiftKey && e.key === "A") {
        setStage("admin");
      }
    }
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  if (stage === "admin") {
    return (
      <Suspense fallback={<div className="min-h-screen" />}>
        <AdminStage onBack={() => setStage("opening")} />
      </Suspense>
    );
  }

  return (
    <Layout stage={stage} onAdminAccess={() => setStage("admin")}>
      <Suspense fallback={<div className="min-h-screen" />}>
        {stage === "opening" && (
          <OpeningStage onComplete={() => setStage("question")} />
        )}
        {stage === "question" && (
          <QuestionStage onUnlock={() => setStage("memories")} />
        )}
        {stage === "memories" && (
          <MemoriesStage onComplete={() => setStage("finale")} />
        )}
        {stage === "finale" && <FinaleStage />}
      </Suspense>
    </Layout>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AppContent />
    </QueryClientProvider>
  );
}
