import Image from "next/image";
import { Header, Work, Writing, Copy } from "./studio";
import { links } from "@/lib/links";
import { ArrowDown, ArrowUpRight, Mail } from "lucide-react";
import { FaGithub as Github, FaLinkedin as Linkedin } from "react-icons/fa";
export default function Home() {
  return (
    <>
      <Header />
      <main id="top">
        <section className="hero">
          <div className="intro">
            <div className="status">
              <i /> Available for opportunities
            </div>
            <h1>
              Sohail
              <br />
              <em>Shaik</em>
              <span>.</span>
            </h1>
            <p>
              Previously Founding Engineer at PrettiFlow. I build AI agents,
              connect them to internal tools and run them on AWS.
            </p>
            <div className="row">
              <a className="btn primary" href="#work">
                Selected work <ArrowDown />
              </a>
              <a className="talk" href={"mailto:" + links.email}>
                Get in touch <ArrowUpRight />
              </a>
            </div>
          </div>
          <div className="portrait">
            <Image
              src="/headshot.png"
              alt="Sohail Shaik"
              priority
              width={600}
              height={740}
            />
            <svg className="orbit" viewBox="0 0 540 530" aria-hidden="true">
              <path
                pathLength={1}
                d="M 69 325 C -90 452 140 568 395 425 C 552 337 545 223 484 222"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
              />
              <g transform="translate(395 425) rotate(12)">
                <path
                  d="M0 -33 Q3 -3 33 0 Q3 3 0 33 Q-3 3 -33 0 Q-3 -3 0 -33"
                  fill="currentColor"
                />
              </g>
            </svg>
          </div>
        </section>
        <div className="disciplines">
          <span>AI Engineer</span>
          <i /> <span>Forward Deployed Engineer</span>
          <i />
          <span>Cloud Engineer</span>
        </div>
        <Work />
        <Writing />
        <section id="experience">
          <small>03 / Career</small>
          <h2>Experience</h2>
          {[
            [
              "Jan 2026 — Dec 2026",
              "PrettiFlow",
              "Founding Engineer",
              "I built the path from a natural-language request to a running application, including isolated code execution, database provisioning and AWS deployment.",
            ],
            [
              "Jan 2023 — Dec 2025",
              "OmniqAI",
              "Software Engineer",
              "I built document search and reporting workflows, integrated internal tools via MCP and helped migrate workloads to Amazon EKS.",
            ],
          ].map(([date, name, title, body]) => (
            <article key={name}>
              <time>{date}</time>
              <div>
                <h3>{name}</h3>
                <b>{title}</b>
              </div>
              <p>{body}</p>
            </article>
          ))}
        </section>
        <section id="stack">
          <small>04 / Toolkit</small>
          <h2>Technical expertise</h2>
          <div className="three">
            {[
              [
                "AI systems",
                "LangChain · RAG · pgvector · MCP · Agent orchestration",
              ],
              [
                "Applications",
                "Python · TypeScript · Next.js · Node.js · FastAPI · PostgreSQL · Redis",
              ],
              [
                "Cloud infrastructure",
                "AWS · Kubernetes · Docker · Terraform · Helm · GitHub Actions · Grafana",
              ],
            ].map(([name, body]) => (
              <div key={name}>
                <h3>{name}</h3>
                <p>{body}</p>
              </div>
            ))}
          </div>
        </section>
        <section id="about">
          <small>05 / About me</small>
          <h2>From workflow to infrastructure</h2>
          <p>
            I’m especially interested in what happens after an agent generates
            code. How do we run it safely, show users what’s happening and
            recover when a deployment fails? Those questions connect my work in
            AI, integrations and cloud engineering.
          </p>
          <p>
            Bachelor’s degree · Brindavan Institute of Technology and Science ·
            2019–2022
          </p>
        </section>
        <footer id="contact">
          <div className="status">
            <i /> Open to AI Engineer, FDE and Cloud Engineer roles
          </div>
          <h2>
            Let’s work <em>together.</em>
          </h2>
          <div className="row">
            <a href={"mailto:" + links.email}>
              <Mail />
              {links.email}
            </a>
            <Copy />
          </div>
          <div className="row">
            <a href={links.github}>
              <Github />
              GitHub
            </a>
            <a href={links.linkedin}>
              <Linkedin />
              LinkedIn
            </a>
            <a href="#top">Back to top ↑</a>
          </div>
        </footer>
      </main>
    </>
  );
}
