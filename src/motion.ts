const motion = matchMedia("(prefers-reduced-motion: no-preference)");
type Change = () => void;
export function transition(kind: "theme" | "filter", update: Change) {
  if (!motion.matches || !document.startViewTransition) {
    update();
    return;
  }
  const root = document.documentElement;
  if (root.dataset.transition) {
    update();
    return;
  }
  root.dataset.transition = kind;
  const animation = document.startViewTransition(update);
  animation.finished.finally(() => delete root.dataset.transition);
}

export function revealProjects() {
  const art = document.querySelectorAll(".flow-art");
  if (!motion.matches || !("IntersectionObserver" in window)) return;
  const observer = new IntersectionObserver(
    (items) => {
      for (const entry of items) {
        if (!entry.isIntersecting) continue;
        const target = entry.target;
        target.classList.add("drawing");
        target.addEventListener("animationend", (event) => {
          if ((event as AnimationEvent).animationName === "draw-route")
            target.classList.remove("drawing");
        });
        observer.unobserve(target);
      }
    },
    { threshold: 0.35 },
  );
  art.forEach((el) => observer.observe(el));
}
