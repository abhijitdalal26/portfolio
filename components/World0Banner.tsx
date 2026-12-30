"use client";

import { useEffect, useRef } from "react";
import { watchBanner } from "@/lib/banner-playback";
import styles from "./World0Banner.module.css";

export function World0Banner() {
  const video = useRef<HTMLVideoElement>(null);

  useEffect(() => watchBanner(video.current!), []);

  return (
    <section id="world0" className={styles.banner} aria-label="World0">
      <picture>
        <source media="(max-width: 480px)" type="image/avif" srcSet="/world0-mobile.avif" />
        <img src="/world0-preview.webp" fetchPriority="high" alt="" width={1120} height={630} />
      </picture>
      <video
        ref={video}
        aria-hidden="true"
        muted loop playsInline preload="none"
      >
        <source media="(max-width: 480px)" src="/world0-mobile-v1-av1.mp4" type='video/mp4; codecs="av01.0.04M.08"' />
        <source media="(max-width: 480px)" src="/world0-mobile-v1.mp4" type="video/mp4" />
        <source src="/world0-preview-av1.mp4" type='video/mp4; codecs="av01.0.05M.08"' />
        <source src="/world0-preview-hevc.mp4" type='video/mp4; codecs="hvc1"' />
        <source src="/world0-preview.mp4" type="video/mp4" />
      </video>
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
