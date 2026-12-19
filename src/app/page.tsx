import fs from "node:fs";
import path from "node:path";
import EffectStrips from "@/components/EffectStrips";
import AskClaude from "@/components/AskClaude";
import ModelCard from "@/components/ModelCard";
import ContactForm from "@/components/ContactForm";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import Icon from "@/components/Icon";
import type { IconName } from "@/lib/icons";
import { LEAD, OWN, SERVICES, WORK, REVIEWS, FAQ } from "@/content/data";
import { SITE, askClaudeUrl } from "@/lib/site";
import { getTowerStats } from "@/lib/github";
import { personLd, faqLd, siteLd } from "@/lib/ld";

export const revalidate = 1800; // live member counts and stars refresh at most every 30 minutes

async function counts() {
  const out: Record<string, number> = {};
  await Promise.all([...LEAD.flatMap((c) => c.codes), ...OWN.map((o) => o.code)].filter(Boolean).map(async (code) => {
    try {
      const r = await fetch(`https://discord.com/api/v10/invites/${code}?with_counts=true`, { next: { revalidate: 1800 }, signal: AbortSignal.timeout(6000), headers: { "User-Agent": "DiscordBot (https://ambersaint.vercel.app, 2.0)" } });
      if (!r.ok) return; const j = await r.json(); if (j.approximate_member_count) out[code] = j.approximate_member_count;
    } catch {}
  }));
  return out;
}
const fmt = (n: number) => (n >= 1e6 ? (n / 1e6).toFixed(1) + "M" : n >= 1e3 ? (n / 1e3).toFixed(n >= 1e4 ? 0 : 1) + "K" : String(n));
const SERVICE_ICONS: IconName[] = ["layers", "shield", "flag", "chart", "terminal", "file"];
const WORK_STYLE: Record<string, { panel: string; icon: IconName }> = { "budget-growth": { panel: "p-sky", icon: "chart" }, "pixel-interactive": { panel: "p-mint", icon: "group" }, tower: { panel: "p-butter", icon: "terminal" } };
const NAME_COLORS: Record<string, string> = { enqrypted_d: "#57F287", voguesfinest: "#EB459E", itzmeenexus: "#7C86FF", blackdragon123567: "#FEE75C", architektos: "#FAA61A" };
const Arrow = ({ s = 18 }: { s?: number }) => <Icon name="arrow" size={s} />;

export default async function Home() {
  const [live, tower] = await Promise.all([counts(), getTowerStats()]);
  const cnt = (codes: string[]) => { const c = codes.map((k) => live[k]).find(Boolean); return c ? <em>{fmt(c)}</em> : null; };
  const shot = (slug: string) => fs.existsSync(path.join(process.cwd(), "public/work", `${slug}-shot.webp`));
  return (
    <>
      <main id="main">
        <section className="hero" id="top" aria-labelledby="h1">
          <div className="wrap">
            <span className="hi" aria-hidden="true">hey, I&apos;m</span>
            <div className="stage">
              <div className="sel">
                <h1 className="name" id="h1"><span>Amber</span><span>Saint</span></h1>
                <i /><i /><span className="tag">Project manager + bot dev</span>
              </div>
              <span className="sticker st-green">Open for commissions</span>
              <span className="sticker st-cream">10M+ members led</span>
              <span className="sticker st-sun">Discord server admin<svg width="34" height="34" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4 3l16 7-7 2-2 7z" stroke="#fff" strokeWidth="1.6" strokeLinejoin="round"/></svg></span>
            </div>
            <p className="lede">I run Discord communities and build the bots they run on. <em>Three years of leading staff, growth and moderation, across servers with 10M+ members combined.</em></p>
            <div className="cta">
              <span className="annot hand" aria-hidden="true">book a call<svg viewBox="0 0 80 60" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M6 8C30 6 60 18 70 50M58 42l12 8 4-14"/></svg></span>
              <a className="btn btn-dark" href={SITE.cal} target="_blank" rel="noopener">Book a call <Arrow /></a>
              <a className="btn btn-blue" href="#work">View work</a>
            </div>
          </div>
          <EffectStrips />
        </section>

        <section className="section" id="work" aria-labelledby="work-h">
          <div className="wrap side">
            <div className="sticky">
              <div className="kicker"><Icon name="layers" size={16} />Selected work</div>
              <h2 className="h2" id="work-h">Projects</h2>
              <p>Three projects from the last three years: what I owned and what came of it. The rest is under NDA for now.</p>
              <div className="links">
                <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
                <a href={SITE.cal} target="_blank" rel="noopener">book a call</a>
                <a href={SITE.github} target="_blank" rel="noopener">GitHub <span className="hand">psst, Tower is open source</span></a>
                <a href={askClaudeUrl} target="_blank" rel="noopener">ask Claude</a>
              </div>
            </div>
            <div className="cards">
              {WORK.map((w) => {
                const st = WORK_STYLE[w.slug]; const img = shot(w.slug) ? `/work/${w.slug}-shot.webp` : w.cover;
                const host = w.href ? new URL(w.href).host : "";
                return (
                  <a key={w.slug} href={`/work/${w.slug}`} className="wcard">
                    <div className={`panel ${st.panel}`}>
                      <div className="tile"><Icon name={st.icon} size={34} /></div>
                      <div className="win"><div className="bar"><i /><i /><i /><span>{host}</span></div><img src={img} alt={`${w.title} preview`} width={1600} height={1000} loading="lazy" decoding="async" /></div>
                    </div>
                    <div className="wmeta"><h3>{w.title}</h3><span>{w.slug === "tower" && tower ? <><Icon name="star" size={15} className="i" /> {tower.stars} · </> : null}{w.role}</span></div>
                    <p className="wdesc">{w.outcome}</p>
                  </a>
                );
              })}
            </div>
          </div>
        </section>

        <section className="section" id="services" aria-labelledby="svc-h">
          <div className="wrap side">
            <div className="sticky"><div className="kicker"><Icon name="sparkles" size={16} />Services</div><h2 className="h2" id="svc-h">What I do</h2><p>Management first. Bots when your server needs a tool that doesn&apos;t exist yet.</p></div>
            <div className="rows">{SERVICES.map((s, i) => (<div className="row" key={s.t}><span className="ic"><Icon name={SERVICE_ICONS[i]} size={30} /></span><div><h3>{s.t}</h3><p>{s.d}</p></div></div>))}</div>
          </div>
        </section>

        <section className="section" id="communities" aria-labelledby="com-h">
          <div className="wrap">
            <div className="kicker"><Icon name="group" size={16} />Communities</div>
            <h2 className="h2" id="com-h" style={{ marginBottom: 44 }}>Where I lead</h2>
            <div className="two-col">
              <ul className="list">{LEAD.map((c) => (<li key={c.name}><b>{c.name}{cnt(c.codes)}</b><span>{c.role}</span></li>))}</ul>
              <div style={{ alignSelf: "start", position: "sticky", top: 100 }}>
                <h3 className="sub">What I own</h3>
                <ul className="list">{OWN.map((o) => (<li key={o.name}><b>{o.code ? <a className="u" href={`https://discord.gg/${o.code}`} target="_blank" rel="noopener">{o.name}</a> : o.name}{cnt([o.code])}</b><span>{o.role}{o.note ? `, ${o.note.charAt(0).toLowerCase()}${o.note.slice(1)}` : ""}</span></li>))}</ul>
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="reviews" aria-labelledby="rev-h">
          <div className="wrap">
            <div className="kicker"><Icon name="message" size={16} />Reviews</div>
            <h2 className="h2" id="rev-h" style={{ marginBottom: 44 }}>What people say</h2>
            <div className="dc">
              <div className="dc-head"># reviews<span>From people I&apos;ve worked with. Typos fixed, nothing else changed.</span></div>
              {REVIEWS.map((r) => (
                <div className="dc-msg" key={r.name}><img src={r.img} alt="" width={44} height={44} loading="lazy" /><div><b style={{ color: NAME_COLORS[r.name] }}>{r.name}</b><p>{r.text}</p></div></div>
              ))}
              <div className="dc-foot"><span>Message #reviews</span><span>+</span></div>
            </div>
            <p className="rev-note">Usernames are theirs.</p>
          </div>
        </section>

        <section className="section" aria-labelledby="ask-h">
          <div className="wrap ask">
            <h2 id="ask-h">Skip the reading. <span className="hand" style={{ fontSize: "1.1em", color: "var(--blue)" }}>Ask Claude.</span></h2>
            <p className="sub2">Claude reads this site, the case studies and my GitHub, then tells you what I do and what to ask me. Press send and it opens with the question ready.</p>
            <AskClaude />
          </div>
        </section>

        <section className="section" aria-labelledby="pl-h">
          <div className="wrap">
            <div className="kicker"><Icon name="pointer" size={16} />Playground</div>
            <h2 className="h2" id="pl-h" style={{ marginBottom: 44 }}>Also built</h2>
            <div className="play">
              <ModelCard name="BB-8" poster="/models/bb-8.webp" src="/models/bb-8.glb" />
              <ModelCard name="R2-D2" poster="/models/r2-d2.webp" src="/models/r2-d2.glb" />
              <div className="note-card"><div><h3>Tower runs live</h3><p style={{ marginTop: 12 }}>Verification, rules and daily questions all run on my own bot in my own server.</p></div><a className="btn btn-dark" href={SITE.discordServer} target="_blank" rel="noopener" style={{ alignSelf: "flex-start" }}>Join the server <Arrow /></a></div>
            </div>
          </div>
        </section>

        <section className="section" id="faq" aria-labelledby="faq-h">
          <div className="wrap side">
            <div className="sticky"><div className="kicker"><Icon name="bookmark" size={16} />FAQ</div><h2 className="h2" id="faq-h">Questions</h2></div>
            <div className="faq">{FAQ.map((f) => (<details key={f.q}><summary>{f.q}<i aria-hidden="true" /></summary><p>{f.a}</p></details>))}</div>
          </div>
        </section>

        <section className="section" id="contact" aria-labelledby="ct-h">
          <div className="wrap contact">
            <div className="book">
              <span className="sticker">Replies within a day</span>
              <div><h2 id="ct-h">Let&apos;s talk about your server.</h2><p>A 30-minute call is the fastest way to find out if we fit. Bring the problem, I&apos;ll bring questions.</p></div>
              <a className="btn btn-dark" href={SITE.cal} target="_blank" rel="noopener">Book a call <Arrow /></a>
            </div>
            <div><h3 className="sub">Or send a brief</h3><ContactForm /></div>
          </div>
        </section>
      </main>
      <Footer />
      <JsonLd data={[siteLd(), personLd(), faqLd()]} />
    </>
  );
}
