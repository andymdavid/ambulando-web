// Product films with one render per theme: <video data-film-src="/films/handoff/tile"> plays tile-dark.av1.mp4 or
// tile-light.av1.mp4 (with the matching .webp poster), or the .h264.mp4 twin where the browser can't play AV1 (most
// iPhones and Intel or M1/M2 Macs in Safari). Safari can answer "probably" for AV1 and then refuse the file, so a
// failed AV1 load also switches every film to H.264. Only the current theme's film loads (the system's, or the one
// picked in the footer's command menu), and it swaps when the theme changes. Films load as they near the screen, so
// they don't compete with the page's first paint; the hero's film is set by an inline script beside it, before this
// runs. Sections import this from their own <script>; Astro bundles it once.
const root = document.documentElement;
const system = matchMedia("(prefers-color-scheme: dark)");
const theme = () => root.dataset.theme || (system.matches ? "dark" : "light");
let codec = document.createElement("video").canPlayType('video/mp4; codecs="av01.0.08M.10"') ? "av1" : "h264";
const videos = [...document.querySelectorAll<HTMLVideoElement>("video[data-film-src]")];
const near = new Set<HTMLVideoElement>(videos.filter((v) => v.hasAttribute("src")));

function load(v: HTMLVideoElement) {
  const t = theme(), src = `${v.dataset.filmSrc}-${t}.${codec}.mp4`;
  if (v.getAttribute("src") === src) return;
  v.poster = `${v.dataset.filmSrc}-${t}.webp`;
  v.src = src;
  v.play().catch((e) => { if (e.name === "NotSupportedError") toH264(); });
}
const refresh = () => near.forEach(load);
function toH264() {
  if (codec === "h264") return;
  codec = "h264";
  refresh();
}
videos.forEach((v) => v.addEventListener("error", () => { if (v.getAttribute("src")?.endsWith(".av1.mp4")) toH264(); }));
if (videos.some((v) => v.error && v.getAttribute("src")?.endsWith(".av1.mp4"))) codec = "h264";

const io = new IntersectionObserver((entries) => {
  for (const e of entries) if (e.isIntersecting) { near.add(e.target as HTMLVideoElement); load(e.target as HTMLVideoElement); io.unobserve(e.target); }
}, { rootMargin: "600px 0px" });
videos.forEach((v) => (near.has(v) ? load(v) : io.observe(v)));

system.addEventListener("change", refresh);
new MutationObserver(refresh).observe(root, { attributes: true, attributeFilter: ["data-theme"] });
