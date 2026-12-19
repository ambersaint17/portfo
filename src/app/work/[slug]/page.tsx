import fs from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import Icon from "@/components/Icon";
import { WORK, TOWER_MODULES } from "@/content/data";
import { SITE } from "@/lib/site";
import { getTowerStats } from "@/lib/github";
import { workLd, personLd } from "@/lib/ld";

export const revalidate = 1800;
export function generateStaticParams() { return WORK.map((w) => ({ slug: w.slug })); }
type P = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { slug } = await params; const w = WORK.find((x) => x.slug === slug); if (!w) return {};
  const title = `${w.title}: ${w.role}`; const desc = `${w.summary} ${w.outcome}`;
  return { title, description: desc, alternates: { canonical: `/work/${w.slug}` },
    openGraph: { type: "article", url: `${SITE.url}/work/${w.slug}`, title: `${title} | Amber Saint`, description: desc, images: [{ url: `/og/${w.slug}.png`, width: 1200, height: 630, alt: `${w.title} case study by Amber Saint` }] },
    twitter: { card: "summary_large_image", title: `${title} | Amber Saint`, description: desc, images: [`/og/${w.slug}.png`] } };
}

export default async function Case({ params }: P) {
  const { slug } = await params; const i = WORK.findIndex((x) => x.slug === slug); if (i < 0) notFound();
  const w = WORK[i]; const others = WORK.filter((x) => x.slug !== slug); const stats = slug === "tower" ? await getTowerStats() : null;
  const img = fs.existsSync(path.join(process.cwd(), "public/work", `${slug}-shot.webp`)) ? `/work/${slug}-shot.webp` : w.cover;
  return (
    <>
      <main id="main" className="cs">
        <div className="wrap">
          <nav className="crumb" aria-label="Breadcrumb"><a href="/">home</a><span aria-hidden="true">/</span><a href="/#work">work</a><span aria-hidden="true">/</span><span>{w.slug}</span></nav>
          <h1>{w.title}</h1>
          <p className="lede">{w.summary}</p>
          <div className="cta" style={{ justifyContent: "flex-start", marginTop: 28 }}>
            <a className="btn btn-dark" href={SITE.cal} target="_blank" rel="noopener">Book a call <Icon name="arrow" size={18} /></a>
            {w.href && <a className="btn btn-blue" href={w.href} target="_blank" rel="noopener">{w.hrefLabel}</a>}
          </div>
          <div className="panel p-sky cs-cover" style={{ aspectRatio: "16/8", paddingTop: 0 }}><img src={img} alt={`${w.title} cover artwork`} width={1600} height={1000} style={{ width: "100%", height: "100%", objectFit: "cover" }} fetchPriority="high" /></div>
          <div className="facts">{w.context.map((c) => (<div className="fact" key={c.k}><small>{c.k}</small><b>{c.v}</b></div>))}</div>
          <div className="cs-body">
            <div>
              <h2 className="h2" style={{ fontSize: "clamp(34px,4.4vw,58px)" }}>What I did</h2>
              <p style={{ color: "var(--ink-2)", marginTop: 20 }}>{w.outcome}</p>
              {w.note && <p style={{ color: "var(--ink-3)", marginTop: 14, fontSize: 15 }}>{w.note}</p>}
              {stats && <div className="gh"><span><b>{stats.stars}</b>GitHub stars</span><span><b>{stats.forks}</b>forks</span></div>}
            </div>
            <div>
              <ul className="did">{w.did.map((d) => <li key={d}>{d}</li>)}</ul>
              {slug === "tower" && (<><h3 className="sub" style={{ marginTop: 40 }}>Modules</h3><div className="tags">{TOWER_MODULES.map((m) => <span className="tag" key={m}>{m}</span>)}</div>
                <div className="cta" style={{ justifyContent: "flex-start" }}><a className="btn btn-blue" href={SITE.towerVideo} target="_blank" rel="noopener">Watch the walkthrough</a><a className="btn btn-blue" href={SITE.discordServer} target="_blank" rel="noopener">Try it live on Discord</a></div></>)}
            </div>
          </div>
          <div className="next">{others.map((o) => (<a key={o.slug} href={`/work/${o.slug}`}><small>Next case study</small><h3>{o.title}</h3></a>))}</div>
        </div>
      </main>
      <Footer />
      <JsonLd data={[personLd(), ...workLd(w)]} />
    </>
  );
}
