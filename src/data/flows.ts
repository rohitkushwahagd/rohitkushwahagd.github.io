export const flows = [
  [
    "Microservices",
    "A product lookup can skip a database round trip when the answer is cached.",
    "Cache hits save time. Short expirations limit stale reads but increase load. The illustrated path shows a miss.",
    "Client:Requests a product by ID.|API gateway:Routes the request to the catalog.|Backend services:Applies business rules.|Cache:Checks for a recent answer.|Database:Reads the authoritative record.",
  ],
  [
    "RAG",
    "A document assistant finds relevant passages before composing an answer.",
    "Larger chunks preserve context but can crowd out relevant evidence. Check retrieval quality separately from answer quality.",
    "Documents:Select approved source files.|Chunking:Split text into passages.|Embeddings:Represent meaning as vectors.|Vector database:Index vectors alongside source IDs.|Retrieval:Match the query to relevant passages.|LLM:Compose an answer from the evidence.|Response:Return the answer with sources.",
  ],
  [
    "AI agents",
    "An assistant can use a tool to look up a current order status.",
    "Limit tool permissions and validate arguments independently. A second call may help with missing data but adds latency.",
    "User query:Describe the task.|Agent:Identify missing facts.|Tool selection:Choose an allowed lookup.|Execution:Validate and call the tool.|Result:Check the returned status.|Response:Summarize verified data.",
  ],
  [
    "Authentication",
    "A user signs in once and presents proof when requesting a resource.",
    "Short token lifetimes reduce exposure but require more frequent renewal. Verify audience and issuer before checking permissions.",
    "Login:Start a sign-in request.|Identity provider:Verify the user.|Token issuance:Issue a scoped access token.|API request:Present the access token.|Authorization:Check permissions for this operation.|Resource:Return permitted data.",
  ],
  [
    "Tracing",
    "One timeline shows where a request spent its time.",
    "Propagate trace context across service boundaries. Sampling saves storage but can miss uncommon failures. Collection happens separately from the response.",
    "Request:Start the trace.|Service A:Record the first operation.|Service B:Link a downstream span.|Database:Measure query duration.|Collector:Receive and export spans.|Visualization:Compare parent and child timings.",
  ],
  [
    "Events",
    "An order can be accepted while downstream work continues independently.",
    "Acknowledge only after durable processing. Retries can deliver duplicates so consumers need idempotent writes.",
    "Producer:Publish an order event.|Kafka topic:Persist events by partition.|Consumer:Read the next record.|Processing:Apply business rules.|Database:Save the outcome.",
  ],
  [
    "AI documentation",
    "Turn an engineering change into a draft that a teammate can check against the source.",
    "Keep source references with each claim. A reusable template speeds up writing, but a reviewer still needs to check omissions and incorrect assumptions.",
    "Change:Describe the intended behavior.|Sources:Select the approved notes and code changes.|Instructions:Specify the audience and document structure.|Draft:Generate a first pass with references.|Review:Check the steps against the actual change.|Publish:Share only the approved version.",
  ],
];
export const skills = [
  [
    "Backend systems",
    "Java · Spring Boot · Microservices · REST APIs",
    "I split dealer workflows into maintainable services so clients can request exactly the operations they need.",
    1,
  ],
  [
    "Enterprise modernization",
    "Java · ApplinX · Character encoding",
    "I expose legacy operations through web interfaces while preserving multilingual data.",
    2,
  ],
  [
    "API integration",
    "REST APIs · Java · MCP",
    "I expose legacy operations to web clients through REST APIs and to agents through MCP tools.",
    2,
  ],
  [
    "Application security",
    "OAuth 2.0 · JWT · OIDC · LDAP · RBAC",
    "I connect identity systems to API access checks so users can reach authorized operations.",
    3,
  ],
  [
    "Observability",
    "OpenTelemetry · Distributed tracing · Audit logging",
    "I connect client and server activity to help support teams isolate failures.",
    0,
  ],
  [
    "Full stack",
    "Angular · TypeScript · HTML5 · CSS3 · Spring Boot",
    "I simplify dealer workflows by changing both the form and the services behind it.",
    1,
  ],
  [
    "Build automation",
    "Jenkins · CI/CD · Gradle · Git · Security scanning",
    "I automate recurring release and server setup tasks to make builds repeatable.",
    5,
  ],
  [
    "AI for developers",
    "AI skills · Documentation automation",
    "I turn recurring drafting tasks into reusable instructions for engineering teams.",
    4,
  ],
  [
    "Applied AI",
    "Spring AI · RAG · ChromaDB · Semantic search",
    "I built an incident research platform that helps IBM engineers find related fixes across tickets, pull requests and documentation.",
    7,
  ],
  [
    "Retrieval and agents",
    "Embeddings · pgvector · Redis · MCP tools",
    "My public Java project explores document retrieval and scoped tools using synthetic support data.",
    6,
  ],
  [
    "Data and infrastructure",
    "SQL · PostgreSQL · Kafka · Docker · Docker Compose · AWS · EC2 · IAM · S3 · RDS",
    "I built event-driven dealer workflows with Kafka and PostgreSQL and operated the containerized services on AWS.",
    1,
  ],
  [
    "Testing and delivery",
    "JUnit 5 · Mockito · Maven",
    "I used automated Java tests and Maven on the General Motors dealer platform.",
    1,
  ],
  [
    "Additional technical skills",
    "Spring MVC · Spring Data JPA · Hibernate · Spring Security · MongoDB · Python · Integration testing",
    "My additional skills cover data access, service security and integration testing. See the recruiter view for my role-specific experience.",
    -1,
  ],
] as const;
