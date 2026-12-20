import Architecture from "../../architecture";
import Link from "next/link";
import { cases } from "../../cases";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Header } from "../../studio";

export function generateStaticParams() {
  return cases.map(({ slug }) => ({ slug }));
}
type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const c = cases.find((x) => x.slug === slug);
  return { title: c?.title + " | Sohail Shaik", description: c?.summary };
}
export default async function Study({ params }: Props) {
  const { slug } = await params;
  const i = cases.findIndex((c) => c.slug === slug);
  if (i < 0) notFound();
  const c = cases[i],
    next = cases[(i + 1) % cases.length];
  return (
    <>
      <Header />
      <main className="study">
        <Link href="/#work">
          <ArrowLeft />
          All work
        </Link>
        <div className="byline">
          <small>{c.company}</small> · {c.role}
        </div>
        <h1>{c.title}</h1>
        <p>{c.summary}</p>
        <Architecture slug={slug} />
        <h2>Engineering decisions</h2>
        {c.decisions.map(([t, p]) => (
          <div className="decision" key={t}>
            <h3>{t}</h3>
            <p>{p}</p>
          </div>
        ))}
        <aside>
          <small>{i === 3 ? "Trade-off" : "Impact"}</small>
          <p>{c.impact}</p>
        </aside>
        <div className="row">
          <a className="btn primary" href={"/work/" + next.slug}>
            Next · {next.company} <ArrowRight />
          </a>
        </div>
      </main>
    </>
  );
}
