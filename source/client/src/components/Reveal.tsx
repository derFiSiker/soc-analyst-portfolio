import { useEffect, useRef, useState, type ReactNode } from "react";

/** Scroll-triggered reveal via IntersectionObserver (no library). Renders the final state immediately under reduced motion. */
export default function Reveal({ children, className = "", fromLeft = false }: { children: ReactNode; className?: string; fromLeft?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={`reveal${fromLeft ? " reveal-from-left" : ""}${visible ? " is-visible" : ""} ${className}`.trim()}>
      {children}
    </div>
  );
}
