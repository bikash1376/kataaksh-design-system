import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Route, Routes } from "react-router";
import { MotionConfig } from "motion/react";
import { Toaster } from "sonner";
import "./index.css";
import { DocsPage } from "@/components/docs/docs-page";
import { ModeProvider } from "@/components/docs/mode";
import { Demo } from "@/demo";
import { Coldkeep } from "@/examples/coldkeep";
import { Voltyard } from "@/examples/voltyard";
import { ColdkeepV2 } from "@/examples/coldkeep-v2";
import { VoltyardV2 } from "@/examples/voltyard-v2";
import { TooltipProvider } from "@/components/ui/tooltip";

const link = document.createElement("link");
link.rel = "icon"; link.type = "image/svg+xml"; link.href = "data:image/svg+xml," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><rect x="1" y="1" width="22" height="22" rx="6" fill="#6b6b6b"/></svg>`);
document.head.append(link);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <MotionConfig reducedMotion="user" transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}>
      <TooltipProvider delay={500}>
        <ModeProvider>
          <BrowserRouter>
            <Routes>
              <Route path="/demo" element={<Demo />} />
              <Route path="/examples/coldkeep" element={<Coldkeep />} />
              <Route path="/examples/voltyard" element={<Voltyard />} />
              <Route path="/examples/coldkeep-v2" element={<ColdkeepV2 />} />
              <Route path="/examples/voltyard-v2" element={<VoltyardV2 />} />
              <Route path="/:slug?" element={<DocsPage />} />
            </Routes>
          </BrowserRouter>
        </ModeProvider>
        <Toaster position="bottom-center" toastOptions={{ unstyled: true, classNames: { toast: "flex w-full items-center justify-between gap-4 rounded-xl bg-[var(--k-ink)] px-4 py-3 text-sm text-[var(--k-on-ink)] shadow-[var(--k-shadow-pop)] sm:w-[340px]", actionButton: "shrink-0 rounded-md px-2 py-1 font-semibold hover:opacity-70" } }} />
      </TooltipProvider>
    </MotionConfig>
  </StrictMode>,
);
