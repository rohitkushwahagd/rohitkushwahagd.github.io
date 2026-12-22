import { p, jobs, projectURL } from "./data/profile";
const one = <T extends HTMLElement = HTMLElement>(s: string) =>
  document.querySelector<T>(s)!;
const menu = one("#menu"),
  nav = one("nav");
function toggle(open: boolean) {
  nav.classList.toggle("open", open);
  menu.setAttribute("aria-expanded", String(open));
}
menu.onclick = () => toggle(!nav.classList.contains("open"));
nav.onclick = () => toggle(false);
one("#theme").onclick = () => {
  const root = document.documentElement;
  root.dataset.theme = root.dataset.theme === "light" ? "dark" : "light";
  try {
    localStorage.theme = root.dataset.theme;
  } catch {}
};
const find = one<HTMLDialogElement>("#find"),
  chat = one<HTMLDialogElement>("#chat");
one("#search").onclick = () => find.showModal();
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") toggle(false);
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
    e.preventDefault();
    if (!document.querySelector("dialog[open]")) find.showModal();
  }
});
document.querySelectorAll<HTMLDialogElement>("dialog").forEach((d) => {
  d.addEventListener("click", (e) => {
    if (e.target === d || (e.target as Element).closest("a,[data-close]"))
      d.close();
  });
});
one("#find input").oninput = () => {
  let count = 0;
  find.querySelectorAll("a").forEach((a) => {
    a.hidden = !a.textContent
      .toLowerCase()
      .includes(one<HTMLInputElement>("#find input").value.toLowerCase());
    if (!a.hidden) count++;
  });
  one("#find p").hidden = !!count;
};
document.querySelectorAll<HTMLElement>("[data-copy]").forEach(
  (b) =>
    (b.onclick = async () => {
      const value = b.dataset.copy || location.href;
      try {
        await navigator.clipboard.writeText(value);
        b.textContent = "Copied";
      } catch {
        prompt("Copy this text", value);
      }
    }),
);
one("[data-open]").onclick = () => chat.showModal();
const qa: [RegExp, string, string][] = [
  [
    /contact|reach|email|connect/,
    p.email || "See the available professional links on the contact page.",
    "/#contact",
  ],
  [
    /salary|notice|visa|age|phone|private|address|availability date/,
    "That information isn’t listed. Please check with Rohit directly.",
    "/#contact",
  ],
  [
    /\bai\b|rag\b|mcp|llm|generative|agent/,
    "Rohit uses AI-assisted engineering workflows at IBM. His personal Spring AI project explores document retrieval and authorized MCP tools with synthetic data.",
    projectURL(6),
  ],
  [
    /remote|hire|location|time zone|role/,
    p.location + " · IST (UTC+5:30). " + p.roles + " " + p.remote,
    "/recruiter/",
  ],
  [
    /impact|achiev|metric|growth/,
    "He helped scale usage from 500 to 15,000 users at Wipro and contributed to a 40% reduction in mean time to resolution at IBM.",
    "/#projects",
  ],
  [
    /trace|tracing|distributed|observability/,
    "He connected client and server operations with OpenTelemetry at IBM, helping reduce mean time to resolution by 40%.",
    projectURL(0),
  ],
  [
    /security|oauth|authentication/,
    "He worked on identity integration and role-based API access controls at IBM.",
    projectURL(3),
  ],
  [
    /wipro|spring|angular/,
    "At Wipro, Rohit developed Spring Boot microservices and Angular interfaces for General Motors. Smart Update cut dealer workflow steps by about 40%.",
    projectURL(1),
  ],
  [
    /ibm|moderniz|mainframe/,
    "At IBM, Rohit works on ApplinX, exposing mainframe operations through Java APIs and improving observability and access control.",
    projectURL(2),
  ],
  [
    /project|work sample/,
    "Explore tracing at IBM, dealer workflows at Wipro and his personal Java RAG project.",
    "/#projects",
  ],
  [
    /experience|career|java|backend|background|resume|about rohit/,
    p.years +
      " years in software engineering. Rohit builds Java APIs at " +
      jobs[0].name +
      " after working with Spring Boot and Angular at " +
      jobs[1].name +
      ".",
    "/recruiter/",
  ],
];
const log = one("[role=log]"),
  input = one<HTMLInputElement>("#chat input");
function ask(q: string) {
  if (!q.trim()) return;
  const [, answer, link] = qa.find(([test]) => test.test(q.toLowerCase())) || [
    null,
    "I don’t have a verified answer for that. Try asking about a project or role.",
    "/recruiter/",
  ];
  const question = document.createElement("b"),
    reply = document.createElement("p"),
    a = document.createElement("a");
  question.textContent = q;
  reply.textContent = answer;
  a.href = link;
  a.textContent = "View details ↗";
  a.className = "accent";
  log.append(question, reply, a);
  log.scrollTop = log.scrollHeight;
  input.value = "";
}
chat.querySelectorAll("button:not([data-close])").forEach((b) => {
  if (!b.closest("form"))
    b.addEventListener("click", () => ask(b.textContent!));
});
one("#chat form").onsubmit = (e) => {
  e.preventDefault();
  ask(input.value);
};
