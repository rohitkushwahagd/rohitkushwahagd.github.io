export const p = {
  name: "Rohit Kushwaha",
  title: "Backend & Applied AI Engineer",
  years: "4+",
  location: "Bengaluru, India",
  zone: "Asia/Kolkata",
  availability: "Open to remote opportunities",
  email: "",
  linkedin: "https://www.linkedin.com/in/rohit-kushwahagd/",
  github: "https://github.com/rohitkushwahagd",
  photo: "",
  meeting: "",
  resume: "/Rohit-Kushwaha.pdf",
  roles:
    "Backend engineering, SDE II, applied AI and full-stack roles on remote teams. Open to freelance projects.",
  about:
    "At Wipro, I worked on both sides of a dealer application. Seeing how many steps a single update took changed how I design APIs. I start with the person doing the work, then trace the request back through the services that support it.",
  remote:
    "I work with distributed teams, document engineering decisions and turn repeatable release tasks into automation. My current focus is applying the same discipline to AI workflows, especially how to evaluate the answers they produce.",
};
export const jobs = [
  {
    name: "IBM India Software Labs",
    role: "Software Developer",
    dates: "Jan 2025 – Present",
    text: "On IBM webMethods ApplinX, I build Java APIs that make mainframe functionality available to web applications. I work on identity integration, role-based access, international character support and client-to-server tracing. I also automate builds and help teammates reuse AI-assisted documentation workflows.",
  },
  {
    name: "Wipro Limited",
    role: "Project Engineer",
    dates: "Jul 2022 – Jan 2025",
    text: "I built Spring Boot microservices and Angular screens for General Motors. I worked with cross-functional teams on response times and Smart Update, a simpler way for dealers to make changes.",
  },
];
export const awards = [
  "Dec 2022 · Bright Beginning Award",
  "Jun 2023 · Atlas Award",
  "Apr 2024 · Creating Magic with Customer",
];
export const metrics = [
  ["30×", "User growth", "Wipro · 500 to 15,000 users"],
  ["24%", "Faster response", "Wipro · Application performance"],
  ["~40%", "Fewer workflow steps", "Wipro · Dealer Smart Update"],
  ["40%", "Lower resolution time", "IBM · Mean time to resolution"],
];
export const projects = [
  {
    slug: "tracing",
    title: "Following a request across services",
    tags: ["Observability", "Backend"],
    stack: "Java · OpenTelemetry",
    flow: "Client span → Server span → Trace viewer",
    problem:
      "When an operation crosses a network boundary, a slow client and a slow server can look identical from a support ticket.",
    work: "I integrated OpenTelemetry tracing across client and server operations in ApplinX. Connecting the two sides of a request gives engineers a timeline to compare with application logs.",
    result: "I contributed to a 40% reduction in mean time to resolution.",
    decision:
      "Trace context needs to cross the same boundaries as the request. Recording every payload would add overhead and risk exposing sensitive data. Timing and operation names are a better starting point.",
    next: "A trace is useful when it answers a support question. I would next test how sampling affects visibility into rare failures.",
    demo: 4,
  },
  {
    slug: "smart-update",
    title: "Simplifying dealer updates",
    tags: ["Full Stack", "Backend"],
    stack: "Angular · Spring Boot · Java",
    flow: "Dealer → Angular form → REST API → Service",
    problem:
      "Dealers had to work through repeated steps to update information in a General Motors application.",
    work: "At Wipro I worked on Smart Update across the application, developed Spring Boot services and Angular interfaces, and optimized application performance.",
    result:
      "Smart Update cut dealer steps by about 40%. Across the application, response time improved by 24% and I helped support growth from 500 to 15,000 users.",
    decision:
      "Fewer clicks help only if users can still see what will change. I would keep validation close to the service and provide immediate feedback in the form.",
    next: "I learned to count user actions alongside API latency. I would also measure how often users need to correct an update.",
    demo: 0,
  },
  {
    slug: "modernization",
    title: "Opening mainframe workflows to the web",
    tags: ["Enterprise Modernization", "Backend"],
    stack: "Java · REST APIs · ApplinX",
    flow: "Web client → REST interface → Legacy operation",
    problem:
      "Teams need web access to established business operations without rewriting the underlying mainframe application.",
    work: "I enhance REST APIs in ApplinX and work on international language and code page support. The challenge is preserving the meaning of data across different character encodings.",
    result:
      "Web applications can reuse existing business functionality through APIs.",
    decision:
      "A narrow contract shields callers from changes in the host interface. It also makes explicit conversion and error handling necessary.",
    next: "Encoding is part of the contract. I would extend round-trip tests with representative multilingual inputs.",
    demo: 0,
  },
  {
    slug: "access",
    title: "Controlling access to enterprise APIs",
    tags: ["Security", "Backend"],
    stack: "Java · OAuth 2.0 · JWT · OIDC · LDAP",
    flow: "Identity provider → API → Role check → Operation",
    problem:
      "Signing in establishes identity. An enterprise application still has to decide which operations each caller may perform.",
    work: "I worked on authentication integrations, role-based API authorization and audit logging for ApplinX.",
    result:
      "Teams can restrict API operations by role and investigate access decisions using audit records.",
    decision:
      "Centralizing policy improves consistency, while operation-specific checks still need business context. Logs should explain a decision without storing bearer tokens.",
    next: "I separate identity failures from permission failures. I would extend tests with explicit denial cases for each role.",
    demo: 3,
  },
  {
    slug: "ai-workflows",
    title: "Reusable AI workflows for developers",
    tags: ["AI"],
    stack: "AI-assisted development · Technical documentation",
    flow: "Engineering task → Reusable instructions → Draft → Review",
    problem:
      "Repeated documentation tasks require engineers to explain the same context and expectations each time.",
    work: "I developed reusable AI skills for engineering and documentation tasks at IBM and shared the workflows with teammates.",
    result:
      "The team has a repeatable starting point for drafting technical material.",
    decision:
      "Reusable instructions improve consistency but can repeat a mistake across many drafts. I treat output as a draft to check against the underlying change.",
    next: "A useful instruction makes review easier. I would evaluate revisions against a small set of approved examples.",
    demo: 2,
  },
  {
    slug: "releases",
    title: "Repeatable builds and releases",
    tags: ["DevOps"],
    stack: "Jenkins · CI/CD · Application servers",
    flow: "Source → Build → Security checks → Deployment",
    problem:
      "Manual build and server setup steps are easy to perform differently across releases.",
    work: "I manage Jenkins pipelines and work on application server automation, dependency analysis and security scanning.",
    result:
      "The release process can repeat automated build and setup tasks across runs.",
    decision:
      "A shared pipeline reduces duplication but can couple unrelated jobs. I prefer small stages with clear inputs and visible failure reasons.",
    next: "Automation needs a clear recovery path. I would test interrupted stages for safe retries.",
    demo: 5,
  },
];
export const projectURL = (i: number) => "/projects/" + projects[i].slug + "/";
export const rag = p.github + "/ai-project/tree/main/java-agentic-rag";
projects.push({
  slug: "agentic-rag",
  title: "Java-native agentic RAG",
  tags: ["AI", "Backend", "Full Stack"],
  stack: "Spring Boot · Spring AI · MCP · pgvector · Kafka · Angular",
  flow: "Documents → Embeddings → pgvector → Retrieval → Spring AI → Answer",
  problem:
    "Support answers need evidence from current documents. A plausible answer based on an outdated version can be worse than no answer.",
  work: "My public learning project pairs a Java service with an Angular workspace. It uses synthetic support documents, separates ingestion from retrieval and exposes authorized MCP tools.",
  result:
    "The repository demonstrates a design for returning evidence with generated answers. It is a local technical project with live checks tracked separately.",
  decision:
    "Version-aware retrieval adds bookkeeping, but it keeps superseded chunks out of new answers. Asynchronous ingestion lets readers keep using the active version while its replacement is indexed.",
  next: "I would evaluate the cited passages separately from the wording of the answer and test document replacement under load.",
  demo: 1,
});
