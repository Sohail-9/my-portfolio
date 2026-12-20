"use client";
import { Art } from "./project-art";
import Link from "next/link";
import { cases } from "./cases";
import { useEffect, useState } from "react";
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
          {["Work", "Experience", "Stack", "About", "Contact"].map((t) => (
            <Link
              key={t}
              href={"/#" + t.toLowerCase()}
              onClick={() => set(false)}
            >
              {t}
            </Link>
          ))}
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
