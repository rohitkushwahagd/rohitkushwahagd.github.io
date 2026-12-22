import { p, jobs, awards, projectURL } from "./data/profile";
import { transition } from "./motion";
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
one("#theme").onclick = (event) => {
  const root = document.documentElement;
  const rect = one("#theme").getBoundingClientRect();
  const x = event.detail ? event.clientX : rect.left + rect.width / 2;
  const y = event.detail ? event.clientY : rect.top + rect.height / 2;
  root.style.setProperty("--origin", x + "px " + y + "px");
  root.style.setProperty(
    "--radius",
    Math.ceil(
      Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y)),
    ) + "px",
  );
  transition("theme", () => {
    root.dataset.theme = root.dataset.theme === "light" ? "dark" : "light";
    try {
      localStorage.theme = root.dataset.theme;
    } catch {}
  });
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
    /contact|reach out|email|connect with/,
    p.email || "See the available professional links on the contact page.",
    "/#contact",
  ],
  [
    /salary|notice|visa|\bage\b|phone|private|address|availability date/,
    "That information isn’t listed. Please check with Rohit directly.",
    "/#contact",
  ],
  [
    /education|degree|university|cgpa|college/,
    p.education + " · " + p.university + " · " + p.study,
    "/recruiter/",
  ],
  [
    /solutions?|services|what can|provide/,
    "Rohit builds AI search over company documents, connects agents to existing systems with MCP and automates engineering documentation. Explore each use case and its supporting work.",
    "/#solutions",
  ],
  [
    /documentation|drafts/,
    "Rohit developed reusable AI instructions for technical documentation at IBM. Engineers review the drafts against the underlying changes.",
    projectURL(4),
  ],
  [/award|recognition/, awards.join(" · "), "/#experience"],
  [
    /mcp|agent/,
    "At IBM, Rohit built MCP APIs so AI agents can invoke legacy enterprise transactions through standardized tools.",
    projectURL(2),
  ],
  [
    /aws|kafka|postgres|docker/,
    "Rohit worked with Kafka and PostgreSQL on SmartUpdate and ran Docker services on AWS using EC2, IAM, S3 and RDS.",
    projectURL(1),
  ],
  [
    /personal project|pgvector|github project/,
    "Rohit’s personal Java RAG project uses Spring AI, pgvector and MCP with synthetic support documents.",
    projectURL(6),
  ],
  [
    /\bai\b|rag\b|llm|generative|hackathon|watsonx|incident|chroma/,
    "Rohit built an AI platform for researching past incidents. It won the IBM watsonx Hackathon and reached 15 teams and about 120 engineers. Research dropped from a day to under an hour.",
    projectURL(7),
  ],
  [
    /remote|hire|location|time zone|role/,
    p.location + " · IST (UTC+5:30). " + p.roles,
    "/recruiter/",
  ],
  [
    /impact|achiev|metric|growth/,
    "GM’s platform grew from about 500 to over 20,000 users. SmartUpdate reduced manual effort by nearly 40%. At IBM, incident research fell from a day to under an hour.",
    "/#projects",
  ],
  [
    /trace|tracing|distributed|observability/,
    "He connected client and server operations with OpenTelemetry at IBM, bringing traces, metrics and centralized logs together for debugging.",
    projectURL(0),
  ],
  [
    /security|oauth|authentication/,
    "He worked on identity integration and role-based API access controls at IBM.",
    projectURL(3),
  ],
  [
    /wipro|spring|angular/,
    "At Wipro, Rohit developed Spring Boot microservices and Angular interfaces for General Motors. SmartUpdate cut manual registration effort by nearly 40% for over 7,000 dealers and the claims team.",
    projectURL(1),
  ],
  [
    /ibm|moderniz|mainframe/,
    "At IBM, Rohit works on ApplinX, building Angular screens and Spring Boot APIs for a product serving over 1,000 enterprise clients.",
    projectURL(2),
  ],
  [
    /project|work sample/,
    "Explore the IBM Resolution Intelligence Platform, GM SmartUpdate, ApplinX modernization and a personal Java RAG project.",
    "/#projects",
  ],
  [
    /experience|career|java|backend|full.stack|background|resume|about rohit/,
    p.years +
      " years in software engineering. Rohit builds AI search tools and Java APIs at " +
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
