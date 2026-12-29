"use client";

import { useEffect, useRef } from "react";
import styles from "./World0Banner.module.css";

export function World0Banner() {
  const video = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const clip = video.current!;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;

    function sync() {
      if (visible && !motion.matches) {
        if (!clip.src) clip.src = "/world0-preview.mp4";
        // Autoplay policies may leave the still preview in place.
        void clip.play().catch(() => {});
      } else {
        clip.pause();
      }
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(clip);
    motion.addEventListener("change", sync);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", sync);
      clip.pause();
    };
  }, []);

  return (
    <section id="world0" className={styles.banner} aria-label="World0">
      <video
        ref={video}
        aria-hidden="true"
        muted loop playsInline preload="none"
        poster="/world0-preview.webp"
      />
      <a
        className={styles.copy}
        href="https://abhijitdalal26.github.io/world0/"
        target="_blank"
        rel="noopener noreferrer"
      >
        <h2>World0</h2>
        <p>Every company is an island. Explore the 3D map from above or surf from shore to shore.</p>
        <span className={styles.explore}>Explore World0</span>
      </a>
    </section>
  );
}
