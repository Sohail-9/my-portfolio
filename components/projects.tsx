"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { LuArrowUpRight } from "react-icons/lu";
import { FaGithub } from "react-icons/fa";
import { TiltCard } from "@/components/tilt-card";
import { links } from "@/lib/links";

const works = [
  {
    number: "01",
    title: "PrettiFlow",
    subtitle: "Multi-Runtime Deployment Engine & Container Orchestration",
    role: "Cloud Engineer · Jan 2026 – Present",
    tag: "99.9% Availability · Sole Infra Engineer",
    logo: "/pretti.png",
    tagClass: "glass-pill-violet text-violet-700 border-violet-300/60",
    description:
      "Architected an automated multi-runtime deployment engine packaging applications to AWS (ECS/Fargate and Lambda) with Cloudflare Workers and Upstash Redis KV for zero-downtime subdomain edge routing. Built container sandbox lifecycle orchestration with an automated prewarming pool and idle reaper for microVMs, BullMQ/Redis worker fleets, real-time log multiplexing (Redis Pub/Sub, WebSockets, SSE), and automated NeonDB provisioning.",
    tech: ["AWS ECS/Fargate", "Lambda", "Cloudflare Workers", "Docker", "Redis / BullMQ", "NeonDB", "WebSockets / SSE"],
    link: links.github,
  },
  {
    number: "02",
    title: "OmniqAI",
    subtitle: "Terraform AWS EKS Migration, CI/CD & Observability",
    role: "DevOps Engineer · Jan 2023 – Dec 2025",
    tag: "Zero-Downtime · -50% Incident Detection",
    logo: "/Omniqai.png",
    tagClass: "glass-pill-emerald text-emerald-700 border-emerald-300/60",
    description:
      "Led a zero-downtime migration from on-premises infrastructure to AWS EKS using Terraform and built multi-environment GitHub Actions CI/CD pipelines. Cut incident detection time by 50% using Prometheus, Grafana, and Alertmanager across Docker Swarm and edge nodes, hardened security with Traefik TLS, WireGuard, and Suricata IDS/IPS, and ran Kubernetes end-to-end with Helm and autoscaling.",
    tech: ["AWS EKS", "Terraform", "Kubernetes", "Helm", "GitHub Actions", "Prometheus", "Grafana", "Traefik", "WireGuard"],
    link: links.github,
  },
  {
    number: "03",
    title: "AI-Assisted Infrastructure Incident Investigation",
    subtitle: "Automated Root-Cause Analysis & Runbook Retrieval",
    role: "Infrastructure Tooling Project",
    tag: "Kubernetes · Observability",
    logo: "/sk-logo.svg",
    tagClass: "glass-pill-sky text-sky-700 border-sky-300/60",
    description:
      "Built an incident investigation workflow collecting Kubernetes events, pod logs (Loki), and Prometheus metrics to generate evidence-backed root-cause hypotheses. Integrated PostgreSQL/pgvector retrieval for historical incidents and runbooks with human-in-the-loop approval for production remediation and post-remediation recovery verification.",
    tech: ["Python", "FastAPI", "Kubernetes", "Prometheus", "Loki", "PostgreSQL", "pgvector"],
    link: links.github,
  },
];

export function Projects() {
  return (
    <section id="work" className="py-24 px-4 sm:px-8 max-w-4xl mx-auto relative">
      {/* Section Header */}
      <div className="mb-14">
        <div className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-zinc-700 mb-4 glass-pill-violet w-fit">
          Selected Work
        </div>
        <h2 className="font-heading font-extrabold text-3xl sm:text-5xl text-zinc-950 tracking-tight">
          What I’ve Built
        </h2>
        <p className="text-zinc-600 text-sm sm:text-base mt-3 max-w-xl">
          A simple overview of the production systems and platforms I have worked on.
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

                  <a
                    href={work.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-xs font-semibold text-zinc-700 hover:text-violet-600 inline-flex items-center gap-1.5 transition-colors"
                  >
                    <FaGithub className="w-3.5 h-3.5" />
                    <span>View on GitHub</span>
                    <LuArrowUpRight className="w-3.5 h-3.5 opacity-70" />
                  </a>
                </div>
              </div>
            </TiltCard>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
