"use client";
import { useEffect, useState } from "react";
import { Mark } from "./Mark";
import Icon from "./Icon";
import CommandPalette from "./CommandPalette";
import { SITE } from "@/lib/site";
import { flipTheme } from "@/lib/theme";

type Lanyard = { discord_status: "online" | "idle" | "dnd" | "offline" };
const LABEL = { online: "Online on Discord", idle: "Away on Discord", dnd: "Busy on Discord", offline: "Open for commissions" } as const;

/* Oriel-style live widgets: real data, small and calm. */
export default function TopBar({ stars }: { stars: number | null }) {
  const [t, setT] = useState(""); const [s, setS] = useState<Lanyard["discord_status"] | null>(null); const [open, setOpen] = useState(false);
  useEffect(() => {
    const f = () => setT(new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", hour12: false, timeZone: SITE.timezone }).format(new Date()));
    f(); const a = setInterval(f, 20000);
    let off = false; const load = () => fetch(`https://api.lanyard.rest/v1/users/${SITE.discordId}`).then((r) => r.json()).then((j) => { if (!off && j?.success) setS(j.data.discord_status); }).catch(() => {});
    load(); const b = setInterval(load, 60000);
    const key = (e: KeyboardEvent) => { if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); setOpen((o) => !o); } };
    addEventListener("keydown", key);
    return () => { off = true; clearInterval(a); clearInterval(b); removeEventListener("keydown", key); };
  }, []);
  return (
    <>
      <header className="top"><div className="wrap top-in">
        <a href="/" className="logo" aria-label="Amber Saint, home"><Mark size={38} /><span>Amber Saint</span></a>
        <div className="pills" role="list" aria-label="Live status">
          <span className="pill" role="listitem"><i className="dot" />{s ? <b>{LABEL[s]}</b> : <b>Open for commissions</b>}</span>
          <span className="pill" role="listitem"><Icon name="clock" size={16} />{t ? <b>{t} IST</b> : <b>GMT+5:30</b>}</span>
          {stars !== null && <span className="pill" role="listitem"><Icon name="star" size={16} /><b>{stars}</b> stars on Tower</span>}
          <span className="pill" role="listitem"><Icon name="group" size={16} /><b>10M+</b> members led</span>
        </div>
        <div className="tools"><button className="round" onClick={() => setOpen(true)} aria-label="Open command menu (Ctrl or Command K)"><Icon name="search" size={20} /></button></div>
      </div></header>
      <CommandPalette open={open} onClose={() => setOpen(false)} onTheme={() => { flipTheme(); }} />
    </>
  );
}
