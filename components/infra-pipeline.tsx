"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  LuGitBranch,
  LuLayers,
  LuServer,
  LuGlobe,
  LuActivity,
  LuShieldCheck,
} from "react-icons/lu";

const nodes = [
  {
    id: "cicd",
    label: "Prompt",
    sub: "App requirements",
    icon: LuGitBranch,
    accent: "text-violet-600",
    pill: "glass-pill-violet",
  },
  {
    id: "iac",
    label: "Generation",
    sub: "LLM code output",
    icon: LuLayers,
    accent: "text-indigo-600",
    pill: "glass-pill-violet",
  },
  {
    id: "compute",
    label: "Sandbox",
    sub: "Isolated execution",
    icon: LuServer,
    accent: "text-emerald-600",
    pill: "glass-pill-emerald",
  },
  {
    id: "edge",
    label: "Deployment",
    sub: "AWS ECS · Lambda",
    icon: LuGlobe,
    accent: "text-sky-600",
    pill: "glass-pill-sky",
  },
  {
    id: "obs",
    label: "Live logs",
    sub: "Redis · WebSockets",
    icon: LuActivity,
    accent: "text-amber-600",
    pill: "glass-pill",
  },
];

export function InfraPipeline() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.65, delay: 0.45 }}
      className="mt-12 rounded-3xl border border-white/80 bg-white/65 p-5 sm:p-6 backdrop-blur-2xl shadow-lg shadow-zinc-900/5 relative overflow-hidden"
    >
      {/* Subtle engineering dot grid */}
      <div className="absolute inset-0 dotted-grid opacity-50 pointer-events-none" />

      {/* Top status bar */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 pb-4 mb-5 border-b border-zinc-200/60">
        <div className="flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-wider text-zinc-700">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-600" />
          </span>
          <span>Inside PrettiFlow</span>
        </div>
        <div className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-emerald-700 bg-emerald-50/80 px-2.5 py-0.5 rounded-full border border-emerald-200/70">
          <LuShieldCheck className="w-3.5 h-3.5" />
          <span>15 → 8 min per build</span>
        </div>
      </div>

      {/* Pipeline Nodes */}
      <div className="relative z-10 grid grid-cols-2 sm:grid-cols-5 gap-3 items-stretch">
        {nodes.map((node, idx) => (
          <React.Fragment key={node.id}>
            <motion.div
              whileHover={{ y: -3, scale: 1.02 }}
              transition={{ duration: 0.2 }}
              className="relative last:col-span-2 sm:last:col-span-1 neo-surface rounded-2xl p-2 sm:p-3.5 border border-white/90 flex flex-col items-start gap-2 cursor-default"
            >
              <div className="flex items-center justify-between w-full">
                <span className={`p-1.5 rounded-lg bg-white shadow-2xs ${node.accent}`}>
                  <node.icon className="w-4 h-4" />
                </span>
                <span className="font-mono text-[10px] text-zinc-400">
                  0{idx + 1}
                </span>
              </div>
              <div>
                <div className="font-heading font-bold text-xs text-zinc-900">
                  {node.label}
                </div>
                <div className="font-mono text-[11px] text-zinc-600 mt-0.5">
                  {node.sub}
                </div>
              </div>
            </motion.div>
          </React.Fragment>
        ))}
      </div>

      {/* Animated SVG flow line underneath on desktop */}
      <div className="relative z-10 mt-4 hidden sm:block">
        <svg className="w-full h-3 overflow-visible" preserveAspectRatio="none">
          <line
            x1="8%"
            y1="6"
            x2="92%"
            y2="6"
            stroke="rgba(124, 58, 237, 0.28)"
            strokeWidth="2"
            strokeDasharray="6 6"
            className="animate-dash-flow"
          />
        </svg>
      </div>
    </motion.div>
  );
}

