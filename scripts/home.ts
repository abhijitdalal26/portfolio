import { watchBanner } from "../lib/banner-playback";
import { changeTheme } from "../lib/theme-transition";

// Only runs on a direct visit to the exported homepage.
const root = document.documentElement;
const system = matchMedia("(prefers-color-scheme: dark)");
function applyTheme(theme: string | null) {
  const dark = theme === "dark" || (theme !== "light" && system.matches);
  root.classList.toggle("dark", dark);
  root.classList.toggle("light", !dark);
  root.style.colorScheme = dark ? "dark" : "light";
}
function restoreTheme() {
  try { applyTheme(localStorage.getItem("theme")); } catch { applyTheme(null); }
}
system.addEventListener("change", restoreTheme);
window.addEventListener("storage", restoreTheme);
window.addEventListener("pageshow", restoreTheme);
document.querySelectorAll<HTMLElement>(".theme-toggle").forEach(button => {
  button.onclick = () => changeTheme(button, root.classList.contains("dark"), next => {
    applyTheme(next);
    try { localStorage.setItem("theme", next); } catch { /* Private browsing */ }
  });
});

const menu = document.querySelector<HTMLElement>(".nav-mobile-menu")!;
const toggle = document.querySelector<HTMLButtonElement>(".nav-hamburger [aria-expanded]")!;
function setMenu(open: boolean) {
  menu.hidden = !open;
  toggle.setAttribute("aria-expanded", String(open));
  toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
}
toggle.onclick = () => setMenu(menu.hidden);
menu.onclick = () => setMenu(false);
document.addEventListener("keydown", e => {
  if (e.key === "Escape" && !menu.hidden) { setMenu(false); toggle.focus(); }
});

const reveal = new IntersectionObserver(entries => {
  for (const entry of entries) if (entry.isIntersecting) {
    entry.target.classList.add("reveal-in");
    reveal.unobserve(entry.target);
  }
}, { rootMargin: "0px 0px -8%" });
window.addEventListener("beforeprint", () => document.querySelectorAll(".reveal").forEach(el => el.classList.add("reveal-in")));
document.querySelectorAll(".reveal").forEach(el => reveal.observe(el));
document.addEventListener("focusin", e => {
  if (e.target instanceof Element) e.target.closest(".reveal")?.classList.add("reveal-in");
});
document.querySelectorAll<HTMLElement>(".glow-card").forEach(card => {
  card.onmousemove = evt => {
    const rect = card.getBoundingClientRect();
    card.style.setProperty("--gx", evt.clientX - rect.left + "px");
    card.style.setProperty("--gy", evt.clientY - rect.top + "px");
  };
});
watchBanner(document.querySelector<HTMLVideoElement>("#world0 video")!);
const clock = document.querySelector<HTMLElement>("[data-mumbai-time]")!;
const format = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit" });
function tick() { clock.textContent = format.format(new Date()); }
tick();
setInterval(tick, 15000);
