"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  LuCloud,
  LuLayers,
  LuBox,
  LuGitBranch,
  LuActivity,
  LuShield,
} from "react-icons/lu";

const stackGroups = [
  {
    title: "Cloud Platforms",
    icon: LuCloud,
    accent: "text-violet-600 bg-violet-50 border-violet-100",
    items: ["AWS (EC2, EKS, ECS, S3, IAM, VPC)", "Azure", "Cloudflare Workers"],
  },
  {
    title: "Infrastructure & IaC",
    icon: LuLayers,
    accent: "text-indigo-600 bg-indigo-50 border-indigo-100",
    items: ["Terraform", "Infrastructure as Code", "Linux", "Networking"],
  },
  {
    title: "Containers & Orchestration",
    icon: LuBox,
    accent: "text-emerald-600 bg-emerald-50 border-emerald-100",
    items: ["Kubernetes", "Helm", "Docker", "Docker Swarm"],
  },
  {
    title: "CI/CD & Automation",
    icon: LuGitBranch,
    accent: "text-sky-600 bg-sky-50 border-sky-100",
    items: ["GitHub Actions", "CI/CD Pipelines", "Python", "Bash"],
  },
  {
    title: "Observability & Monitoring",
    icon: LuActivity,
    accent: "text-amber-600 bg-amber-50 border-amber-100",
    items: ["Prometheus", "Grafana", "Alertmanager", "Loki", "CloudWatch"],
  },
  {
    title: "Security & Databases",
    icon: LuShield,
    accent: "text-rose-600 bg-rose-50 border-rose-100",
    items: ["Traefik TLS", "WireGuard", "Suricata IDS/IPS", "PostgreSQL", "Redis"],
  },
];

export function CloudStack() {
  return (
    <section id="stack" className="py-20 px-4 sm:px-8 max-w-4xl mx-auto relative">
      <div className="mb-12">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-zinc-700 mb-4 glass-pill-emerald w-fit"
        >
          Core Infrastructure Stack
        </motion.div>
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.08 }}
          className="font-heading font-extrabold text-3xl sm:text-5xl text-zinc-950 tracking-tight"
        >
          Tools &amp; Platforms
        </motion.h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {stackGroups.map((group, idx) => (
          <motion.div
            key={group.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.45, delay: idx * 0.05 }}
            whileHover={{ y: -4 }}
            className="rounded-3xl border border-white/85 bg-white/75 p-5 backdrop-blur-xl shadow-md shadow-zinc-900/5 hover:shadow-lg hover:border-violet-300/50 transition-all duration-300"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className={`p-2 rounded-xl border ${group.accent}`}>
                <group.icon className="w-4 h-4" />
              </div>
              <h3 className="font-heading font-bold text-sm text-zinc-900">
                {group.title}
              </h3>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {group.items.map((item) => (
                <span
                  key={item}
                  className="inline-flex items-center rounded-lg bg-zinc-100/85 px-2.5 py-1 text-[11px] font-mono font-medium text-zinc-700 border border-zinc-200/60"
                >
                  {item}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

