import { flows } from "./data/flows";
import { revealProjects, transition } from "./motion";
revealProjects();
const get = <T extends HTMLElement = HTMLElement>(s: string) =>
  document.querySelector<T>(s)!;
const buttons = (s: string, fn: (btn: HTMLButtonElement) => void) =>
  document
    .querySelectorAll<HTMLButtonElement>(s)
    .forEach((b) => (b.onclick = () => fn(b)));
const active = (s: string, b: HTMLElement) =>
  document
    .querySelectorAll(s)
    .forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
buttons(".filters button", (b) => {
  if (b.getAttribute("aria-pressed") === "true") return;
  transition("filter", () => {
    active(".filters button", b);
    document
      .querySelectorAll<HTMLElement>(".card")
      .forEach(
        (a) =>
          (a.hidden =
            b.textContent !== "All" &&
            !a.dataset.tags!.split("|").includes(b.textContent)),
      );
  });
});
buttons("[data-skill]", (b) => {
  const d = get<HTMLDialogElement>("#skill");
  get("#skill h2").textContent = b.dataset.skill!;
  get("#skill small").textContent = b.dataset.level!;
  get("#skill p").textContent = b.dataset.use!;
  get<HTMLAnchorElement>("#skill a").href = b.dataset.link!;
  d.showModal();
});
let timer = 0;
function demo(i: number) {
  clearInterval(timer);
  active(".demos button", get('[data-demo="' + i + '"]'));
  const [, desc, trade, path] = flows[i];
  get("#sim p").textContent = desc;
  get("#sim details p").textContent = trade;
  const box = get("#steps"),
    steps = path.split("|").map((x) => x.split(":"));
  box.replaceChildren();
  const select = (n: number, back = false) => {
    active("#steps button", box.children[n] as HTMLElement);
    get("#sim output").textContent = back
      ? "← Return to " + steps[n][0]
      : steps[n].join(" · ");
  };
  steps.forEach(([label], idx) => {
    const b = document.createElement("button");
    b.textContent = label;
    b.onclick = () => {
      clearInterval(timer);
      select(idx);
    };
    box.append(b);
  });
  const reset = () => {
    clearInterval(timer);
    select(0);
  };
  get("#play").onclick = () => {
    reset();
    let n = 0;
    timer = window.setInterval(() => {
      n++;
      const end = steps.length - 1;
      if (n > end && (i === 4 || i === 5)) {
        clearInterval(timer);
        get("#sim output").textContent =
          i === 5
            ? "Processing complete · Offset acknowledged"
            : "Trace ready for analysis";
        return;
      }
      select(n > end ? 2 * end - n : n, n > end);
      if (n === end * 2) clearInterval(timer);
    }, 950);
  };
  get("#reset").onclick = reset;
  reset();
}
buttons("[data-demo]", (b) => demo(Number(b.dataset.demo)));
const id = Number(new URLSearchParams(location.search).get("flow") ?? 1);
demo(flows[id] ? id : 1);
const time = () =>
  (get("time").textContent = new Date().toLocaleTimeString("en-IN", {
    timeZone: "Asia/Kolkata",
    hour: "numeric",
    minute: "2-digit",
  }));
time();
setInterval(time, 30000);
const email = get<HTMLFormElement>("#email");
if (email)
  email.onsubmit = (e) => {
    e.preventDefault();
    const data = new FormData(email),
      o = get("#email output"),
      msg = String(data.get("message")).trim();
    if (data.get("website") || msg.length < 10) {
      o.textContent = "Please enter at least ten characters.";
      return;
    }
    location.href =
      "mailto:" +
      email.dataset.to +
      "?subject=" +
      encodeURIComponent("Portfolio enquiry from " + data.get("name")) +
      "&body=" +
      encodeURIComponent(msg + "\n\n" + data.get("email"));
    o.textContent =
      "Send from your email app. If it didn’t open, copy the address above.";
  };
const sections = Array.from(document.querySelectorAll("main section"));
const links = Array.from(document.querySelectorAll("nav a"));
let previous = "";
function mark(id: string) {
  if (previous === id) return;
  previous = id;
  for (const a of links)
    a.classList.toggle("active", a.getAttribute("href") === "/#" + id);
}
const visible = new Set<Element>();
const sectionObserver = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (
        entry.isIntersecting &&
        (entry.target.id !== "contact" || entry.intersectionRatio >= 0.5)
      )
        visible.add(entry.target);
      else visible.delete(entry.target);
    }
    const current = sections.find((s) => visible.has(s));
    if (current) mark(visible.has(sections.at(-1)!) ? "contact" : current.id);
  },
  { rootMargin: "-90px 0px -60px 0px", threshold: [0, 0.5] },
);
sections.forEach((s) => sectionObserver.observe(s));
mark(location.hash.slice(1) || "home");
