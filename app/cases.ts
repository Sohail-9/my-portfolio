export const cases = [
  {
    slug: "prettiflow",
    company: "PrettiFlow",
    role: "Founding Engineer · Jan 2026 – Dec 2026",
    title: "Getting generated code into production",
    result: "15 → 8 min",
    label: "Prompt to deployment",
    tags: "Sandboxing · Redis · AWS",
    summary:
      "I built the execution and deployment pipeline behind PrettiFlow. Two different waits mattered here. Users needed the sandbox to start quickly, then they needed to see what was happening during a much longer build.",
    decisions: [
      [
        "Move startup work ahead of the request",
        "Starting a fresh sandbox took about three seconds. I kept a pool of environments ready so a request could take an existing one. That brought startup to roughly 100 ms when capacity was available. A warm pool also consumes resources between requests, so I added a worker to reclaim idle environments.",
      ],
      [
        "Make the build observable",
        "I used BullMQ and Redis for background work and Redis Pub/Sub to carry logs to connected clients. The browser could follow execution over WebSockets while provisioning continued. A live stream alone cannot reconstruct events a disconnected client missed.",
      ],
      [
        "Enforce limits where code runs",
        "I added input and output checks, action blocking and loop detection in the execution layer. I also built a CLI for provisioning and deployment so the same operations were available outside the browser.",
      ],
    ],
    impact:
      "The full path from prompt to deployed app went from 15 minutes to 8 after I redesigned generation, provisioning and deployment. The sandbox improvement accounts for seconds of that change. It measures a separate part of the system.",
  },
  {
    slug: "reporting",
    company: "OmniqAI",
    role: "Software Engineer · Jan 2023 – Dec 2025",
    title: "Connecting AI reports to internal tools",
    result: "40% lower",
    label: "Hot-path query latency",
    tags: "MCP · pgvector · PostgreSQL",
    summary:
      "A report could depend on both written documents and data held by internal services. I built the APIs, retrieval layer and user interface that connected these sources to a multi-step reporting workflow.",
    decisions: [
      [
        "Use different paths for documents and actions",
        "I built semantic search for collaborative documents using PostgreSQL and pgvector. For operations that needed a live tool call, I implemented MCP servers. This let an agent retrieve relevant text and call an internal service through separate interfaces.",
      ],
      [
        "Let users follow long-running work",
        "I moved long model requests to Redis queues and connected the Next.js interface to worker state through WebSockets. That gave users progress feedback while the job ran. It also meant tracking the state of a job independently of the original HTTP request.",
      ],
      [
        "Separate connection pressure from query cost",
        "I used PgBouncer to pool connections and partial indexes to narrow the rows indexed for frequently used queries. Partial indexes save work when a query matches the index predicate. Other queries still need a suitable access path.",
      ],
    ],
    impact:
      "Latency fell 40% on the frequently used database queries I optimized. That figure covers database access only. Model generation and calls to other services still contribute to total report time.",
  },
  {
    slug: "migration",
    company: "OmniqAI",
    role: "Software Engineer · Jan 2023 – Dec 2025",
    title: "Moving services to Amazon EKS",
    result: "50% less time",
    label: "To detect incidents",
    tags: "AWS · Terraform · Kubernetes",
    summary:
      "I helped move on-premises workloads to AWS. My work covered repeatable releases across environments and monitoring services that still ran on Docker Swarm and edge nodes.",
    decisions: [
      [
        "Separate provisioning from releases",
        "I worked with Terraform for infrastructure and Helm for application releases. I built GitHub Actions pipelines for multiple environments so application changes had a repeatable path into Kubernetes. This split also leaves two configurations to keep aligned.",
      ],
      [
        "Keep visibility across the migration",
        "An EKS dashboard alone would have missed workloads outside Kubernetes. I connected Prometheus metrics from Docker Swarm and edge nodes to Grafana for inspection and Alertmanager for notifications.",
      ],
    ],
    impact:
      "The monitoring changes cut the time to detect incidents in half. Detection ends when the issue is identified. Recovery and resolution take additional time.",
  },
  {
    slug: "octaclaw",
    company: "OctaClaw",
    role: "Engineering project · TypeScript and Node.js",
    title: "Scheduling agents with dependencies",
    result: "2,000 / 6,000",
    label: "Context limits in characters",
    tags: "Task graphs · Agent runtimes",
    summary:
      "I built an orchestrator that splits a goal into tasks. The scheduler has to answer two questions before dispatching work. Which tasks are ready, and how much of the earlier work should each one receive?",
    decisions: [
      [
        "Schedule the ready set",
        "The planner describes the tasks and their dependencies. The scheduler asks the graph for ready nodes and dispatches that batch. Independent work can proceed together, while a dependent step waits for its inputs. The scheduler also bounds repeated rounds with no ready work.",
      ],
      [
        "Bound the handoff between agents",
        "One long research result could consume most of a downstream prompt. The scheduler truncates each dependency contribution at 2,000 characters and the accumulated context at 6,000, adding a truncation marker. These thresholds count characters, not model tokens.",
      ],
      [
        "Keep task budgets separate",
        "The parallel runtime allocates a budget to each child process. That limits how much of the shared budget a delegated task can spend. A tight allocation can also end useful work early.",
      ],
    ],
    impact:
      "The scheduler can pass information between agents without copying every previous output into every prompt. Truncation can discard a relevant detail near the end of a result. That is the key trade-off behind these limits.",
  },
];
