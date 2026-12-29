"use client";

import { useEffect, useRef, useState } from "react";

// Native iframe lazy loading can start several Plotly instances at once.
export function ChartFrame({ src, title, height }: { src: string; title: string; height: number }) {
  const container = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setNear(true);
      observer.disconnect();
    }, { rootMargin: "480px" });
    observer.observe(container.current!);
    return () => observer.disconnect();
  }, []);
  return (
    <div ref={container} style={{ height }}>
      {near ? <iframe src={src} title={title} style={{ width: "100%", height: "100%", border: "none", display: "block" }} />
        : <a href={src}>{title}</a>}
    </div>
  );
}
