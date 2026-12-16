// Product films with one render per theme: <video data-film-src="/films/handoff/tile"> plays tile-dark.av1.mp4 or
// tile-light.av1.mp4 (with the matching .webp poster). Only the current theme's film loads (the system's, or the one
// picked in the footer's command menu), and it swaps when the theme changes. Sections import this from their own
// <script>; Astro bundles it once.
const root = document.documentElement;
const system = matchMedia("(prefers-color-scheme: dark)");
const theme = () => root.dataset.theme || (system.matches ? "dark" : "light");

function set() {
  const t = theme();
  document.querySelectorAll<HTMLVideoElement>("video[data-film-src]").forEach((v) => {
    const src = `${v.dataset.filmSrc}-${t}.av1.mp4`;
    if (v.getAttribute("src") === src) return;
    v.poster = `${v.dataset.filmSrc}-${t}.webp`;
    v.src = src;
    v.play().catch(() => {});
  });
}

set();
system.addEventListener("change", set);
new MutationObserver(set).observe(root, { attributes: true, attributeFilter: ["data-theme"] });
