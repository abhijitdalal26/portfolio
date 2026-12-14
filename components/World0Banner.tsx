"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./World0Banner.module.css";

export function World0Banner() {
  const video = useRef<HTMLVideoElement>(null);
  const control = useRef<HTMLButtonElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const clip = video.current!;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    let paused = motion.matches;

    function sync() {
      if (visible && !paused) {
        if (!clip.src) clip.src = "/world0.mp4";
        void clip.play().catch(() => setPlaying(false));
      } else {
        clip.pause();
      }
    }

    function preferenceChanged() {
      paused = motion.matches;
      sync();
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(clip);
    motion.addEventListener("change", preferenceChanged);
    const button = control.current!;
    function toggle() {
      paused = !clip.paused;
      sync();
    }
    button.addEventListener("click", toggle);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", preferenceChanged);
      button.removeEventListener("click", toggle);
      clip.pause();
    };
  }, []);

  return (
    <section id="world0" className={styles.banner} aria-label="World0">
      <video
        ref={video}
        aria-hidden="true"
        muted loop playsInline
        poster="/world0.webp"
        onPlaying={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      <a
        href="https://abhijitdalal26.github.io/world0/"
        target="_blank"
        rel="noopener noreferrer"
        onPointerMove={(event) => {
          if (event.pointerType !== "mouse") return;
          const box = event.currentTarget.getBoundingClientRect();
          const x = (event.clientX - box.left) / box.width;
          const y = (event.clientY - box.top) / box.height;
          video.current!.style.translate = (0.5 - x) * 2 + "% " + (0.5 - y) * 3 + "%";
        }}
        onPointerLeave={() => { video.current!.style.translate = ""; }}
      >
        <h2>World0</h2>
        <p>What if companies were countries?</p>
        <p>Explore 400+ companies as islands in an interactive 3D world.</p>
        <span>Explore World0
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M5 19 19 5M5 5h14v14" />
          </svg>
        </span>
      </a>
      <button ref={control} type="button" aria-label={playing ? "Pause flyover" : "Play flyover"}>
        <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
          <path d={playing ? "M3 2h3v12H3zm7 0h3v12h-3z" : "M4 2l10 6-10 6z"} />
        </svg>
      </button>
    </section>
  );
}
