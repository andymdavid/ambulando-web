// Scroll behaviour for the homepage: reveals, and the two pinned scenes (03 and 05).

const io = new IntersectionObserver(
  (entries) => {
    for (const e of entries) {
      if (e.isIntersecting) {
        e.target.classList.add("in");
        io.unobserve(e.target);
      }
    }
  },
  { rootMargin: "0px 0px -12% 0px" },
);
document.querySelectorAll("[data-reveal]").forEach((el) => io.observe(el));

// A pinned scene is a tall section whose sticky stage steps through `data-steps` states as it scrolls.
// Inside it, [data-at="n"] turns on from step n onwards, and [data-only="n"] is on at step n alone.
const pins = [...document.querySelectorAll("[data-pin]")];

function update() {
  for (const pin of pins) {
    const r = pin.getBoundingClientRect();
    const run = pin.offsetHeight - window.innerHeight;
    const p = Math.min(1, Math.max(0, -r.top / Math.max(1, run)));
    const steps = Number(pin.dataset.steps);
    const step = Math.min(steps - 1, Math.floor(p * steps));
    pin.style.setProperty("--p", p.toFixed(4));
    if (pin.dataset.step === String(step)) continue;
    pin.dataset.step = String(step);
    pin.querySelectorAll("[data-at]").forEach((el) => el.classList.toggle("on", step >= Number(el.dataset.at)));
    pin.querySelectorAll("[data-only]").forEach((el) => el.classList.toggle("on", step === Number(el.dataset.only)));
  }
}

let queued = false;
const schedule = () => {
  if (queued) return;
  queued = true;
  requestAnimationFrame(() => {
    queued = false;
    update();
  });
};
window.addEventListener("scroll", schedule, { passive: true });
window.addEventListener("resize", schedule);
update();
