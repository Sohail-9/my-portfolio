"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { TiltCard } from "@/components/tilt-card";

const works = [
  {
    "number": "01",
    "title": "PrettiFlow",
    "subtitle": "From a prompt to a running application",
    "role": "Founding Engineer · Jan 2026 – Dec 2026",
    "tag": "15 → 8 min per build",
    "description": "I redesigned the path from code generation to deployment. Generated code runs in isolated sandboxes, and users can follow the build through live logs.",
    "detail": "Keeping sandboxes ready reduced startup time from about 3 seconds to 100 milliseconds. An idle reaper releases unused capacity. Redis and WebSockets stream results while the app deploys to AWS.",
    "tech": [
      "LLMs",
      "Docker",
      "Redis",
      "WebSockets",
      "AWS Fargate"
    ],
    "logo": "/pretti.png",
    "tagClass": "glass-pill-violet text-violet-700 border-violet-300/60"
  },
  {
    "number": "02",
    "title": "OmniqAI",
    "subtitle": "Reporting across internal tools and documents",
    "role": "Software Engineer · Jan 2023 – Dec 2025",
    "tag": "Workflow integration",
    "description": "I built a reporting workflow that retrieves relevant documents and lets agents call internal tools through MCP. Users can follow each step in a Next.js interface.",
    "detail": "I moved long-running model requests into Redis queues and streamed job state over WebSockets. PostgreSQL and pgvector support document search. Connection pooling and partial indexes cut latency on frequently used queries by 40%.",
    "tech": [
      "Python",
      "LangChain",
      "MCP",
      "pgvector",
      "Next.js"
    ],
    "logo": "/Omniqai.png",
    "tagClass": "glass-pill-emerald text-emerald-700 border-emerald-300/60"
  },
  {
    "number": "03",
    "title": "OmniqAI · Cloud migration",
    "subtitle": "Moving on-premises workloads to Amazon EKS",
    "role": "Software Engineer · Jan 2023 – Dec 2025",
    "tag": "50% faster incident detection",
    "description": "I helped move workloads to AWS with Terraform and Kubernetes. I built GitHub Actions pipelines for multiple environments and used Helm to manage deployments.",
    "detail": "I connected Prometheus metrics to Grafana dashboards and Alertmanager notifications across Docker Swarm and edge nodes. This monitoring work halved the time it took to detect incidents.",
    "tech": [
      "AWS EKS",
      "Terraform",
      "Helm",
      "GitHub Actions",
      "Prometheus"
    ],
    "logo": "/Omniqai.png",
    "tagClass": "glass-pill-sky text-sky-700 border-sky-300/60"
  },
  {
    "number": "04",
    "title": "OctaClaw",
    "subtitle": "Coordinating specialist AI agents",
    "role": "Technical project",
    "tag": "Parallel execution",
    "description": "I built an engine that breaks a goal into tasks and runs independent work in parallel. Agents handle research, code generation, review and testing.",
    "detail": "A dependency graph determines which tasks can start. Agents can use Jira, email, HTTP, database and filesystem integrations to act on their results.",
    "tech": [
      "TypeScript",
      "Node.js",
      "Jira",
      "HTTP"
    ],
    "logo": "/sk-logo.svg",
    "tagClass": "glass-pill-violet text-violet-700 border-violet-300/60"
  },
  {
    number: "05",
    title: "Incident investigation assistant",
    role: "Infrastructure tooling project",
    subtitle: "Tracing Kubernetes incidents with AI",
    tag: "Human review",
    logo: "/sk-logo.svg",
    tagClass: "glass-pill-sky text-sky-700",
    description: "I built a tool that combines Kubernetes events, logs and metrics with relevant runbooks to suggest likely causes of an incident.",
    detail: "The workflow retrieves similar incidents with pgvector. An operator approves production changes, and the system checks for recovery after remediation.",
    tech: ["Python", "FastAPI", "Loki", "Prometheus", "pgvector"]
  }
];

export function Projects() {
  return (
    <section id="work" className="py-14 sm:py-24 px-4 sm:px-8 max-w-4xl mx-auto relative">
      {/* Section Header */}
      <div className="mb-8 sm:mb-14">
        <div className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-zinc-700 mb-4 glass-pill-violet w-fit">
          Selected Work
        </div>
        <h2 className="font-heading font-extrabold text-3xl sm:text-5xl text-zinc-950 tracking-tight">
          What I’ve Built
        </h2>
        <p className="text-zinc-600 text-sm sm:text-base mt-3 max-w-xl">
          Explore the AI systems, workflow integrations and cloud infrastructure behind my work.
        </p>
      </div>

      {/* Projects List */}
      <div className="space-y-8">
        {works.map((work) => (
          <motion.div
            key={work.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5 }}
          >
            <TiltCard glowColor="rgba(124, 58, 237, 0.16)" maxTilt={4}>
              <div className="rounded-3xl border border-white/80 bg-white/75 p-6 sm:p-8 backdrop-blur-xl shadow-lg shadow-zinc-900/5 hover:shadow-xl hover:border-violet-300/50 transition-all duration-300">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs font-bold text-violet-600 bg-violet-50 px-2.5 py-0.5 rounded-full border border-violet-100 shadow-2xs">
                      {work.number}
                    </span>
                    <span className="text-xs font-mono font-medium text-zinc-500">
                      {work.role}
                    </span>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-[11px] font-mono font-semibold ${work.tagClass}`}>
                    {work.tag}
                  </span>
                </div>

                {/* Title with small official company logo */}
                <div className="flex items-center gap-3 mb-1">
                  <div className="relative w-8 h-8 rounded-xl overflow-hidden border border-white/80 bg-white/80 shadow-2xs flex-shrink-0 flex items-center justify-center">
                    <Image
                      src={work.logo}
                      alt={work.title}
                      width={28}
                      height={28}
                      className="object-contain"
                    />
                  </div>
                  <h3 className="font-heading font-bold text-2xl sm:text-3xl text-zinc-950">
                    {work.title}
                  </h3>
                </div>

                <p className="font-mono text-xs text-zinc-500 mb-4 pl-11">
                  {work.subtitle}
                </p>

                <p className="text-zinc-600 text-sm sm:text-base leading-relaxed mb-6">
                  {work.description}
                </p>

                {/* Tech Chips */}
                <div className="flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-zinc-200/60">
                  <div className="flex flex-wrap gap-2">
                    {work.tech.map((item) => (
                      <motion.span
                        key={item}
                        whileHover={{ y: -2, scale: 1.04 }}
                        transition={{ duration: 0.15 }}
                        className="inline-flex items-center rounded-lg bg-zinc-100/80 px-2.5 py-1 text-xs font-mono font-medium text-zinc-600 border border-zinc-200/50 cursor-default"
                      >
                        {item}
                      </motion.span>
                    ))}
                  </div>

                  <details className="text-sm text-zinc-700">
                    <summary className="cursor-pointer font-semibold text-violet-800">Engineering details</summary>
                    <p className="mt-3 leading-relaxed">{work.detail}</p>
                  </details>
                </div>
              </div>
            </TiltCard>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
