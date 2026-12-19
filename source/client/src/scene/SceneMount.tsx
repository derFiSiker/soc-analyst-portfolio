import { Suspense, lazy, useEffect, useMemo, useRef, useState, type ComponentType } from "react";

/**
 * Lazy 3D mount: the three.js scene chunk loads only when its layer scrolls
 * into view (the Vite SPA equivalent of `dynamic(() => ..., { ssr: false })` —
 * there is no SSR in this static build; canvases are pure decoration).
 */
type SceneProps = { variant?: string };
type SceneComponent = ComponentType<SceneProps>;

export default function SceneMount({ loader, className, variant }: {
  loader: () => Promise<{ default: SceneComponent }>;
  className?: string;
  variant?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const LazyScene = useMemo(() => lazy(loader), [loader]);

  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) { setVisible(true); return; }
    const observer = new IntersectionObserver((entries) => {
      if (entries[0]?.isIntersecting) { setVisible(true); observer.disconnect(); }
    }, { rootMargin: "240px" });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={`r3f-layer ${className ?? ""}`.trim()} aria-hidden="true">
      {visible && (
        <Suspense fallback={null}>
          <LazyScene variant={variant} />
        </Suspense>
      )}
    </div>
  );
}
