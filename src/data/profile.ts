export const p = {
  name: "Rohit Kushwaha",
  title: "Full-Stack Developer",
  years: "4+",
  location: "Bengaluru, India",
  zone: "Asia/Kolkata",
  availability: "Open to remote opportunities",
  email: "rohitkushwahatk98@gmail.com",
  linkedin: "https://www.linkedin.com/in/rohit-kushwahagd/",
  github: "https://github.com/rohitkushwahagd",
  photo: "",
  meeting: "",
  resume: "/Rohit-Kushwaha.pdf",
  focus: "Java · Spring Boot · Angular",
  summary:
    "years building web applications with Java, Spring Boot and Angular. At IBM, my AI search tool cut incident research from a full day to under an hour.",
  education: "B.Tech in Electronics & Communication Engineering",
  university: "Guru Gobind Singh Indraprastha University, New Delhi",
  study: "Sep 2019 – May 2022 · CGPA 8.8/10",
  roles:
    "I’m open to remote full-stack, Java backend and applied AI roles, as well as freelance projects.",
  about:
    "At Wipro, I worked with a team of more than 30 engineers across locations. Our dealers had to re-enter information after each vehicle diagnosis. I built SmartUpdate to bring the diagnostic data straight into the registration form. That work taught me to look for the handoffs where people lose time.",
  remote:
    "At IBM, I applied the same idea to incident research. Engineers needed to find past fixes across tickets, code reviews and documentation. My hackathon project brought those sources together, and teams across IBM began using it.",
};
export const jobs = [
  {
    name: "IBM India Software Labs",
    role: "Software Engineer",
    dates: "Jan 2025 – Present",
    text: "I build Angular interfaces and Spring Boot APIs for IBM webMethods ApplinX, a modernization product serving 1,000+ enterprise clients. I exposed legacy transactions as MCP tools, added support for 27 more code pages and instrumented services with OpenTelemetry.",
    outcome:
      "My Resolution Intelligence Platform won the IBM watsonx Hackathon. About 120 engineers across 15 teams adopted it, cutting research on similar incidents from a day to under an hour.",
    stack:
      "Java · Spring Boot · Angular · TypeScript · Spring AI · RAG · ChromaDB · MCP · OAuth 2.0 · JWT · Gradle",
  },
  {
    name: "Wipro Limited",
    role: "Project Engineer",
    dates: "Jul 2022 – Dec 2024",
    text: "I built SmartUpdate for General Motors with a distributed team of 30+ engineers. The workflow uses Angular, Spring Boot services and Kafka events to populate dealer registrations from completed vehicle diagnoses. I deployed and operated the services on AWS.",
    outcome:
      "SmartUpdate reduced manual registration effort by nearly 40% for over 7,000 dealers and the claims team. The platform grew from about 500 to more than 20,000 users.",
    stack:
      "Java · Spring Boot · Angular · Kafka · PostgreSQL · Docker · AWS · JUnit 5 · Mockito · Maven",
  },
];
export const awards = [
  "IBM watsonx Hackathon winner",
  "Shining Star of the Year",
  "Creating Magic with Customer",
  "Atlas Award",
  "Bright Beginning Award",
];
export const metrics = [
  ["20K+", "Platform users", "GM · Up from about 500", 1],
  ["<1 hr", "Incident research", "IBM · Previously a full day", 7],
  ["~40%", "Less manual effort", "GM · 7,000+ dealers", 1],
  ["1,000+", "Enterprise clients", "IBM · ApplinX", 2],
] as const;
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
    result:
      "I connected traces, metrics and centralized logs so engineers can investigate client and server activity together.",
    decision:
      "Trace context needs to cross the same boundaries as the request. Recording every payload would add overhead and risk exposing sensitive data. Timing and operation names are a better starting point.",
    next: "A trace is useful when it answers a support question. I would next test how sampling affects visibility into rare failures.",
    demo: 4,
  },
  {
    slug: "smart-update",
    title: "Automating dealer registrations at GM",
    tags: ["Full Stack", "Backend", "DevOps"],
    stack: "Angular · TypeScript · Spring Boot · Kafka · PostgreSQL · AWS",
    flow: "Vehicle diagnosis → Kafka event → Spring Boot service → Dealer form",
    problem:
      "After a technician completed a diagnosis, dealers had to re-enter vehicle, dealer and diagnostic information to register a software update.",
    work: "I built SmartUpdate on General Motors’ VCAM platform. It retrieves the completed diagnosis and fills the Angular form automatically. I implemented versioned REST APIs with structured errors, used PostgreSQL for persistence and ran containerized services on AWS using EC2, IAM, S3 and RDS.",
    result: jobs[1].outcome,
    decision:
      "Automatic population removes typing but creates a dependency on diagnostic data. I’d distinguish a missing diagnosis from a temporary service failure so the dealer knows whether to wait or correct the registration.",
    next: "I would track corrections to prefilled fields alongside time saved, and test duplicate diagnosis events against the registration workflow.",
    demo: 5,
  },
  {
    slug: "modernization",
    title: "Opening mainframe workflows to the web",
    tags: ["Enterprise Modernization", "Full Stack", "Backend", "AI"],
    stack: "Angular · Java · Spring Boot · REST APIs · MCP",
    flow: "Web client → REST interface → Legacy operation",
    problem:
      "Teams need web access to established business operations without rewriting the underlying mainframe application.",
    work: "I built Angular screens over Java and Spring Boot services for webMethods ApplinX. I also built Model Context Protocol (MCP) APIs that let AI agents invoke legacy transactions through standardized tools.",
    result:
      "ApplinX serves 1,000+ enterprise clients. I extended host connectivity with 27 additional code pages, including Devanagari and Korean.",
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

projects.push({
  slug: "resolution-intelligence",
  title: "Finding past incident fixes in under an hour",
  tags: ["AI", "Backend"],
  stack: "Spring AI · RAG · ChromaDB · Semantic search",
  flow: "Incident description → Semantic search → Related tickets and changes → Evidence review",
  problem:
    "When an incident resembled an earlier one, engineers could spend a full day searching issues, pull requests and engineering documentation for the previous fix.",
  work: "I built the Resolution Intelligence Platform as a personal hackathon project at IBM. It lets engineers research related incidents using evidence from Jira, GitHub pull requests and documentation. The project won the IBM watsonx Hackathon.",
  result:
    "Research fell from a full day to under an hour. The platform reached 15 teams and about 120 engineers at IBM.",
  decision:
    "An incident can look familiar and still have a different root cause. I treat a retrieved fix as a lead for an engineer to verify against the original evidence.",
  next: "I would measure how often the first few results contain a useful fix, then review cases where the search surfaced a similar symptom with a different cause.",
  demo: 1,
});
