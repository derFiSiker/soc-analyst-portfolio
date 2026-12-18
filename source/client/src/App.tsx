import { lazy, Suspense, useEffect, useState } from "react";
import { ChevronUp } from "lucide-react";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
import CaseStudyPage from "./pages/CaseStudyPage";
import LegalPage from "./pages/LegalPage";
import { isCaseFileId } from "@/content/caseFiles";

const CaseFilePage = lazy(() => import("./pages/CaseFilePage"));

/** Signal Trace: global dark theme required for the carbon, slate, and BVB09 Yellow SOC portfolio experience. */


function Router({ language }: { language: "de" | "en" }) {
  const path = window.location.pathname.replace(/\/+$/, "");
  const caseMatch = path.match(/\/case-studies\/([^/]+)(?:\/index\.html)?$/);

  if (caseMatch?.[1] && isCaseFileId(caseMatch[1])) {
    return <Suspense fallback={<div className="casefile-route-loading" role="status" aria-label={language === "de" ? "Fallakte wird geladen" : "Loading case file"} />}><CaseFilePage caseId={caseMatch[1]} /></Suspense>;
  }
  if (caseMatch) return <CaseStudyPage caseId={caseMatch[1]} />;
  // A static export opened as /static-site/index.html must render the portfolio,
  // rather than being interpreted as an unknown SPA route.
  if (path === "/impressum") {
    return <LegalPage type="impressum" />;
  }

  if (path === "/datenschutz") {
    return <LegalPage type="datenschutz" />;
  }
  return <Home />;
}

// NOTE: About Theme
// - First choose a default theme according to your design style (dark or light bg), than change color palette in index.css
//   to keep consistent foreground/background color across components
// - If you want to make theme switchable, pass `switchable` ThemeProvider and use `useTheme` hook

function App() {
  const [showTop, setShowTop] = useState(false);
  const [language, setLanguage] = useState<"de" | "en">(() => window.localStorage.getItem("marco-soc-language") === "en" ? "en" : "de");
  useEffect(() => {
    const update = () => setShowTop(window.scrollY > 420);
    const syncLanguage = (event?: Event) => {
      const eventLanguage = event instanceof CustomEvent ? event.detail : undefined;
      setLanguage(eventLanguage === "en" || eventLanguage === "de" ? eventLanguage : window.localStorage.getItem("marco-soc-language") === "en" ? "en" : "de");
    };
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("storage", syncLanguage);
    window.addEventListener("portfolio-language-change", syncLanguage);
    update();
    return () => { window.removeEventListener("scroll", update); window.removeEventListener("storage", syncLanguage); window.removeEventListener("portfolio-language-change", syncLanguage); };
  }, []);
  return (
    <ErrorBoundary>
      <ThemeProvider
        defaultTheme="dark"
        // switchable
      >
        <TooltipProvider>
          <Toaster />
          <Router language={language} />
          {showTop && <button className="back-to-top" type="button" aria-label={language === "de" ? "Zum Seitenanfang" : "Back to top"} title={language === "de" ? "Zum Seitenanfang" : "Back to top"} onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}><ChevronUp size={23} strokeWidth={2.5} /></button>}
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
