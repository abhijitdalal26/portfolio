export function watchBanner(clip: HTMLVideoElement) {
  // Keep the responsive still visible until playback actually starts.
  function started() { clip.dataset.started = ""; }
  clip.addEventListener("playing", started, { once: true });
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let visible = false;
  let ready = document.readyState === "complete";
  function loaded() {
    ready = true;
    sync();
  }

  function sync() {
    if (ready && visible && !document.hidden && !motion.matches) {
      // Autoplay policies may leave the still preview in place.
      void clip.play().catch(() => {});
    } else {
      clip.pause();
    }
  }

  const observer = new IntersectionObserver(([entry]) => {
    // On phones, wait for the rider to be in view before fetching a multi-MB loop.
    visible = entry.isIntersecting && (entry.intersectionRatio >= 0.8 || entry.intersectionRect.height >= window.innerHeight * .8 ||
      !window.matchMedia("(max-width: 760px)").matches);
    sync();
  }, { threshold: [0, 0.8] });
  observer.observe(clip);
  window.addEventListener("load", loaded);
  document.addEventListener("visibilitychange", sync);
  motion.addEventListener("change", sync);
  return () => {
    observer.disconnect();
    clip.removeEventListener("playing", started);
    window.removeEventListener("load", loaded);
    document.removeEventListener("visibilitychange", sync);
    motion.removeEventListener("change", sync);
    clip.pause();
  };
}
