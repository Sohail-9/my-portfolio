"use client";
import { Art } from "./project-art";
import Link from "next/link";
import { cases } from "./cases";
import { posts, postTags } from "./posts";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  Menu,
  X,
  Moon,
  Sun,
  Copy as Duplicate,
  Check,
  Asterisk,
} from "lucide-react";
import { links } from "@/lib/links";
export function Header() {
  const [open, set] = useState(false),
    [dark, theme] = useState(true);
  useEffect(() => {
    queueMicrotask(() => theme(localStorage.getItem("theme") !== "light"));
    function key(e: KeyboardEvent) {
      if (e.key === "Escape") set(false);
    }
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, []);
  useEffect(() => {
    document.documentElement.dataset.theme = dark ? "dark" : "light";
  }, [dark]);
  useEffect(() => {
    const items = Array.from(
      document.querySelectorAll<HTMLAnchorElement>("header nav a"),
    );
    const sections = items.map((link) =>
      document.getElementById(link.hash.slice(1)),
    );
    let frame = 0;
    function update() {
      frame = 0;
      const end =
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 2;
      let current = -1;
      sections.forEach((section, i) => {
        if (
          section &&
          (end ||
            section.getBoundingClientRect().top <=
              Math.min(innerHeight * 0.32, 260))
        )
          current = i;
      });
      items.forEach((item, i) => {
        if (i === current) item.setAttribute("aria-current", "location");
        else item.removeAttribute("aria-current");
      });
    }
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);
  return (
    <header>
      <Link className="skip" href="/#work">
        Skip to work
      </Link>
      <div className="progress" />
      <div className="wrap">
        <Link href="/#top" className="brand" onClick={() => set(false)}>
          <Asterisk /> Sohail Shaik
        </Link>
        <nav className={open ? "open" : ""}>
          {["Work", "Writing", "Experience", "Stack", "About", "Contact"].map(
            (t) => (
              <Link
                key={t}
                href={"/#" + t.toLowerCase()}
                onClick={() => set(false)}
              >
                {t}
              </Link>
            ),
          )}
        </nav>
        <button
          aria-label="Toggle theme"
          aria-pressed={dark}
          onClick={() => {
            theme(!dark);
            localStorage.setItem("theme", dark ? "light" : "dark");
          }}
        >
          {dark ? <Sun /> : <Moon />}
        </button>
        <button
          className="menu"
          aria-label="Menu"
          aria-expanded={open}
          onClick={() => set(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}
export function Copy() {
  const [label, set] = useState("Copy");
  return (
    <button
      aria-live="polite"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(links.email);
          set("Copied");
          setTimeout(() => set("Copy"), 1800);
        } catch {
          set("Select the email to copy");
        }
      }}
    >
      {label === "Copied" ? <Check /> : <Duplicate />}
      {label}
    </button>
  );
}
const filters = ["All work", "AI Engineer", "FDE", "Cloud Engineer"];
const keys = ["all", "ai", "fde", "cloud"];
export function Work() {
  const [role, set] = useState(0);
  useEffect(() => {
    const sync = () =>
      set(
        Math.max(
          0,
          keys.indexOf(new URLSearchParams(location.search).get("role") || ""),
        ),
      );
    sync();
    window.addEventListener("popstate", sync);
    return () => window.removeEventListener("popstate", sync);
  }, []);
  return (
    <section id="work">
      <small>01 / Case studies</small>
      <div className="line">
        <h2>Selected work</h2>
        <div className="filters">
          {filters.map((t, i) => (
            <button
              key={t}
              aria-pressed={i === role}
              onClick={() => {
                set(i);
                history.replaceState(
                  null,
                  "",
                  i ? "/?role=" + keys[i] + "#work" : "/#work",
                );
              }}
            >
              {t}
            </button>
          ))}
        </div>
      </div>
      {[
        [0, 1, 2, 3],
        [0, 3, 1],
        [1, 0],
        [2, 0],
      ][role].map((i) => {
        const c = cases[i];
        return (
          <Link key={c.slug} className="entry" href={"/work/" + c.slug}>
            <Art index={i} />
            <div>
              <small>
                0{i + 1} / {c.company}
              </small>
              <h3>{c.title}</h3>

              <span>{c.tags}</span>
            </div>
            <div className="outcome">
              <strong>{c.result}</strong>
              <span>{c.label}</span>
              <b>
                Read case study <ArrowUpRight />
              </b>
            </div>
          </Link>
        );
      })}
    </section>
  );
}

interface Wire {
  d: string;
  x2: number;
  y2: number;
  delay: number;
  animate: boolean;
}

export function Writing() {
  const [active, setActive] = useState<string | null>(null);
  const [wires, setWires] = useState<Wire[]>([]);
  const wrapRef = useRef<HTMLDivElement>(null);
  const postRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const tagRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const computeWires = useCallback(
    (tag: string | null, animate: boolean) => {
      const wrap = wrapRef.current;
      if (!tag || !wrap) {
        setWires([]);
        return;
      }
      const tagEl = tagRefs.current[tag];
      if (!tagEl) {
        setWires([]);
        return;
      }
      const box = wrap.getBoundingClientRect();
      const tb = tagEl.getBoundingClientRect();
      const x1 = tb.left - box.left + 4;
      const y1 = tb.top - box.top + tb.height / 2;

      const next: Wire[] = [];
      let matchIdx = 0;
      posts.forEach((post, i) => {
        if (!post.tags.includes(tag)) return;
        const postEl = postRefs.current[i];
        if (!postEl) return;
        const pb = postEl.getBoundingClientRect();
        const x2 = pb.right - box.left + 14;
        const y2 = pb.top - box.top + pb.height / 2;
        const mid = (x1 + x2) / 2;
        next.push({
          d: `M${x1} ${y1} C${mid} ${y1} ${mid} ${y2} ${x2} ${y2}`,
          x2,
          y2,
          delay: animate ? matchIdx * 90 : 0,
          animate,
        });
        matchIdx++;
      });
      setWires(next);
    },
    [],
  );

  useEffect(() => {
    let raf = 0;
    const onResize = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => computeWires(active, false));
    };
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
    };
  }, [active, computeWires]);

  function selectTag(tagId: string) {
    const next = active === tagId ? null : tagId;
    setActive(next);
    requestAnimationFrame(() => computeWires(next, true));
  }

  let litOrder = 0;

  return (
    <section id="writing">
      <small>02 / Articles</small>
      <h2>Writing</h2>
      <div className="writing-wrap" ref={wrapRef}>
        <div className="writing-posts">
          {posts.map((post, i) => {
            const lit = !!active && post.tags.includes(active);
            const delay = lit ? `${litOrder++ * 90}ms` : "0ms";
            const sharedProps = {
              className: `writing-post${lit ? " lit" : ""}`,
              style: { "--fill-delay": delay } as React.CSSProperties,
            };
            const inner = (
              <>
                <span className="writing-title">{post.title}</span>
                <span className="writing-meta">
                  {post.platform} · {post.readTime} · {post.year}
                  <ArrowUpRight />
                </span>
              </>
            );
            return post.external ? (
              <a
                key={post.href}
                ref={(el) => {
                  postRefs.current[i] = el;
                }}
                href={post.href}
                target="_blank"
                rel="noopener noreferrer"
                {...sharedProps}
              >
                {inner}
              </a>
            ) : (
              <Link
                key={post.href}
                ref={(el) => {
                  postRefs.current[i] = el;
                }}
                href={post.href}
                {...sharedProps}
              >
                {inner}
              </Link>
            );
          })}
        </div>

        <div
          className="writing-tags"
          role="group"
          aria-label="Filter writing by tag"
        >
          {postTags.map((tag) => {
            const count = posts.filter((p) => p.tags.includes(tag.id)).length;
            const pressed = active === tag.id;
            return (
              <button
                key={tag.id}
                ref={(el) => {
                  tagRefs.current[tag.id] = el;
                }}
                type="button"
                className="writing-tag"
                aria-pressed={pressed}
                onClick={() => selectTag(tag.id)}
              >
                <span className="writing-dot" aria-hidden="true" />
                <span>{tag.label}</span>
                <span className="writing-count">{count}</span>
              </button>
            );
          })}
        </div>

        <svg className="writing-wires" aria-hidden="true">
          {wires.map((w, idx) => (
            <g key={`${active}-${idx}`}>
              <path
                d={w.d}
                pathLength={1}
                className={`writing-wire${w.animate ? " animate" : ""}`}
                style={{ "--wire-delay": `${w.delay}ms` } as React.CSSProperties}
              />
              <circle
                cx={w.x2}
                cy={w.y2}
                r={3}
                className={`writing-wire-end${w.animate ? " animate" : ""}`}
                style={{ "--wire-delay": `${w.delay}ms` } as React.CSSProperties}
              />
            </g>
          ))}
        </svg>
      </div>
    </section>
  );
}
