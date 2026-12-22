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
    "REST APIs · Java",
    "I connect web clients to existing business processes so teams can reuse proven logic.",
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
    "Angular · Spring Boot",
    "I simplify dealer workflows by changing both the form and the services behind it.",
    1,
  ],
  [
    "Build automation",
    "Jenkins · CI/CD · Security scanning",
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
    "AI applications",
    "Spring AI · LLMs · MCP",
    "I explore how a business application can use a narrowly scoped tool to answer a question with current data.",
    -3,
  ],
  [
    "Retrieval and agents",
    "RAG · Embeddings · ChromaDB · pgvector",
    "I study how to retrieve source passages for document questions and give reviewers evidence to check.",
    -2,
  ],
  [
    "Data and infrastructure",
    "SQL · PostgreSQL · Redis · Kafka · Docker · Kubernetes · AWS",
    "A cache can offload repeat reads while the database remains authoritative.",
    -1,
  ],
  [
    "Currently learning",
    "Python · LLMOps · AI evaluations · AI observability · Model serving · AI cost optimization · Advanced distributed systems",
    "I’m studying how to measure answer quality, latency and cost together.",
    -2,
  ],
] as const;
