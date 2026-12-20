"use client";
import { useState, useId } from "react";
import {
  Monitor,
  Cpu,
  Layers,
  Radio,
  Box,
  Cloud,
  Workflow,
  Database,
  FileText,
  ArrowRight,
  Maximize2,
  X,
} from "lucide-react";
import { maps } from "./maps";
import styles from "./map.module.css";
import { useRef } from "react";
const icons = {
  app: Monitor,
  cpu: Cpu,
  queue: Layers,
  stream: Radio,
  box: Box,
  cloud: Cloud,
  route: Workflow,
  db: Database,
  file: FileText,
};
const pos = (n: number) => [190 + (n % 3) * 360, 87 + Math.floor(n / 3) * 158];
function wire(a: number, b: number) {
  const [x, y] = pos(a),
    [u, v] = pos(b),
    dx = Math.sign(u - x),
    dy = Math.sign(v - y);
  if (a === 9 && b === 0)
    return { d: "M84 561 H34 V87 H76", x: 34, y: 324, rotate: true };
  if (a === 4 && b === 10)
    return {
      d: "M515 285 V324 H370 V482 H480 V513",
      x: 370,
      y: 420,
      rotate: true,
    };
  if (a === 4 && b === 2)
    return { d: "M636 205 V166 H910 V135", x: 760, y: 166 };
  if (a === 8 && b === 10)
    return { d: "M836 443 V482 H614 V513", x: 725, y: 482 };
  if (a === 9 && b === 7)
    return { d: "M190 521 V482 H480 V451", x: 370, y: 482 };
  if (!dy)
    return {
      d: "M" + (x + 106 * dx) + " " + y + " H" + (u - 114 * dx),
      x: (x + u) / 2,
      y,
    };
  if (!dx)
    return {
      d: "M" + x + " " + (y + 40 * dy) + " V" + (v - 48 * dy),
      x,
      y: (y + v) / 2,
    };
  return {
    d:
      "M" +
      x +
      " " +
      (y + 40 * dy) +
      " V" +
      (y + v) / 2 +
      " H" +
      u +
      " V" +
      (v - 48 * dy),
    x: (x + u) / 2,
    y: (y + v) / 2,
  };
}
function Canvas({
  slug,
  index,
  set,
}: {
  slug: string;
  index: number;
  set: (i: number) => void;
}) {
  const m = maps[slug];

  const current = m.nodes[index];
  const [focus, filter] = useState(false);

  const linked = (i: number) =>
    m.edges.some(
      ([a, b]) => (a === index && b === i) || (a === i && b === index),
    );
  const unique = useId().replace(/[^a-z0-9]/gi, "") + slug;
  return (
    <div>
      <div className={styles.key}>
        <span>Direct flow</span>
        <span>
          {slug === "octaclaw"
            ? "Events & recovery"
            : slug === "prettiflow"
              ? "Logs & lookups"
              : "Events & monitoring"}
        </span>
        <button onClick={() => filter(!focus)} aria-pressed={focus}>
          {focus ? "Show all connections" : "Focus on selection"}
        </button>
      </div>
      <div className={styles.pan}>
        <div className={styles.board}>
          <svg viewBox="0 0 1100 648" aria-hidden="true">
            <defs>
              {["#8274dd", "#008d86"].map((color, i) => (
                <marker
                  key={i}
                  id={unique + i}
                  viewBox="0 0 10 10"
                  refX="9"
                  refY="5"
                  markerWidth="5"
                  markerHeight="5"
                  orient="auto"
                >
                  <path d="M0 0L10 5L0 10Z" fill={color} />
                </marker>
              ))}
            </defs>
            {m.edges.map(([a, b, t, dash], k) => {
              const l = wire(a, b);
              const active = a === index || b === index;
              return (
                <g key={k} opacity={!focus || active ? 1 : 0.12}>
                  <path
                    d={l.d}
                    fill="none"
                    stroke={dash ? "#008d86" : "#8274dd"}
                    strokeDasharray={dash ? "5 4" : undefined}
                    strokeWidth={active ? 2.6 : 1.8}
                    markerEnd={"url(#" + unique + Number(!!dash) + ")"}
                  />
                  <g
                    transform={
                      "translate(" +
                      l.x +
                      " " +
                      l.y +
                      ") rotate(" +
                      (l.rotate ? -90 : 0) +
                      ")"
                    }
                  >
                    <rect
                      width={t.length * 7.2 + 12}
                      x={-t.length * 3.6 - 6}
                      y="-11"
                      height="22"
                      rx="6"
                      fill="var(--card)"
                    />
                    <text
                      textAnchor="middle"
                      y="4"
                      fill="var(--fg)"
                      fontSize="12"
                      fontFamily="var(--mono)"
                    >
                      {t}
                    </text>
                  </g>
                </g>
              );
            })}
          </svg>
          {m.nodes.map(([name, sub, type], i) => {
            if (!name) return null;
            const Icon = icons[type as keyof typeof icons];
            const [x, y] = pos(i);
            return (
              <button
                aria-pressed={index === i}
                key={name}
                style={{
                  left: (x - 106) / 11 + "%",
                  top: (y - 40) / 6.48 + "%",
                  opacity: focus && index !== i && !linked(i) ? 0.45 : 1,
                }}
                onClick={() => set(i)}
              >
                <Icon />
                <span>
                  {name}
                  <small>{sub}</small>
                </span>
              </button>
            );
          })}
        </div>
      </div>
      <div className={styles.inspect} aria-live="polite">
        <div>
          <small>Design decision</small>
          <h3>{current[0]}</h3>
          <p>{current[3]}</p>
        </div>
        <div>
          <small>Connected components</small>
          {m.edges
            .filter(([a, b]) => a === index || b === index)
            .map(([a, b, t]) => {
              const inbound = b === index;
              const other = inbound ? a : b;
              return (
                <button key={t + other} onClick={() => set(other)}>
                  {inbound ? m.nodes[other][0] : t}
                  <ArrowRight />
                  {inbound ? t : m.nodes[other][0]}
                  <span>{inbound ? "In" : "Out"}</span>
                </button>
              );
            })}
        </div>
      </div>
    </div>
  );
}
const routes: Record<string, [string, number[]][]> = {
  prettiflow: [
    ["Build", [1, 2, 5, 4, 7]],
    ["Logs", [5, 4, 3, 6]],
    ["Traffic", [11, 8, 7]],
  ],
  reporting: [
    ["Reporting", [9, 6, 3, 4, 7]],
    ["Indexing", [0, 1, 2]],
    ["Retrieval", [4, 5, 2]],
    ["Progress", [4, 10, 9]],
  ],
  migration: [
    ["Release", [3, 4, 5, 2]],
    ["Provisioning", [0, 1, 2]],
    ["Alerts", [6, 7, 10, 11]],
  ],
  octaclaw: [
    ["Dispatch", [0, 1, 4, 7]],
    ["Handoff", [7, 6, 3, 4]],
    ["Recovery", [7, 10, 9, 0]],
  ],
};
export default function Architecture({ slug }: { slug: string }) {
  const m = maps[slug],
    options = routes[slug];
  const [path, choose] = useState(0);
  const [index, set] = useState(m.focus);
  const steps = options[path][1];
  const selected = steps.includes(index) ? index : steps[0];
  const dialog = useRef<HTMLDialogElement>(null);
  return (
    <div id="architecture" className={styles.shell}>
      <div className={styles.top}>
        <h2>{m.title}</h2>
        <button onClick={() => dialog.current?.showModal()}>
          <Maximize2 />
          Full map
        </button>
      </div>
      <div className={styles.tabs}>
        {options.map(([label, nodes], k) => (
          <button
            key={label}
            aria-pressed={k === path}
            onClick={() => {
              choose(k);
              set(nodes.includes(m.focus) ? m.focus : nodes[0]);
            }}
          >
            {label}
          </button>
        ))}
      </div>
      <div className={styles.track}>
        {steps.map((n, k) => {
          const [name, sub, type] = m.nodes[n],
            Icon = icons[type as keyof typeof icons];
          return (
            <div key={n}>
              <button aria-pressed={selected === n} onClick={() => set(n)}>
                <Icon />
                <span>
                  {name}
                  <em>{sub}</em>
                </span>
              </button>
              {k < steps.length - 1 && <ArrowRight />}
            </div>
          );
        })}
      </div>
      <div className={styles.note} aria-live="polite">
        <strong>{m.nodes[selected][0]}</strong>
        <p>{m.nodes[selected][3]}</p>
      </div>
      <dialog ref={dialog} aria-label={m.title}>
        <div className={styles.head}>
          <h3>{m.title}</h3>
          <button onClick={() => dialog.current?.close()}>
            <X />
            Close
          </button>
        </div>
        <p className={styles.subtitle}>{m.description}</p>
        <Canvas slug={slug} index={index} set={set} />
      </dialog>
    </div>
  );
}
