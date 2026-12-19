"use client";
import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform, type MotionValue } from "motion/react";
import Icon from "./Icon";
import type { IconName } from "@/lib/icons";
import { SITE, askClaudeUrl } from "@/lib/site";
import { flipTheme } from "@/lib/theme";

type Item = { label: string; icon: IconName; href?: string; ext?: boolean; act?: () => void };

function Dk({ mouse, item, theme }: { mouse: MotionValue<number>; item: Item; theme: string }) {
  const ref = useRef<HTMLAnchorElement & HTMLButtonElement>(null);
  const d = useTransform(mouse, (v) => { const b = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 }; return v - b.x - b.width / 2; });
  const w = useSpring(useTransform(d, [-130, 0, 130], [48, 78, 48]), { mass: 0.1, stiffness: 170, damping: 14 });
  const icon = item.act && item.icon === "sun" && theme === "dark" ? "moon" : item.icon;
  const inner = (<><span className="tip">{item.label}</span><Icon name={icon as IconName} size={22} /></>);
  const style = { width: w, height: w };
  return item.href
    ? <motion.a ref={ref} className="dk" style={style} href={item.href} aria-label={item.label} {...(item.ext ? { target: "_blank", rel: "noopener" } : {})}>{inner}</motion.a>
    : <motion.button ref={ref} className="dk" style={style} onClick={item.act} aria-label={item.label}>{inner}</motion.button>;
}

/* Magnifying dock on a liquid-glass pill; the glass uses an SVG displacement filter where the browser allows it. */
export default function Dock() {
  const mouse = useMotionValue(Infinity); const [theme, setTheme] = useState("light");
  useEffect(() => { const read = () => setTheme(document.documentElement.dataset.theme || "light"); read(); const mo = new MutationObserver(read); mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] }); return () => mo.disconnect(); }, []);
  const items: (Item | "sep")[] = [
    { label: "Home", icon: "home", href: "/" }, { label: "Work", icon: "layers", href: "/#work" }, { label: "Services", icon: "sparkles", href: "/#services" },
    { label: "Communities", icon: "group", href: "/#communities" }, { label: "Reviews", icon: "message", href: "/#reviews" }, "sep",
    { label: "Ask Claude", icon: "zap", href: askClaudeUrl, ext: true }, { label: "Book a call", icon: "calendar", href: SITE.cal, ext: true }, "sep",
    { label: "Switch theme", icon: "sun", act: () => flipTheme() },
  ];
  return (
    <div className="dock-wrap">
      <nav className="dock" aria-label="Main" onMouseMove={(e) => mouse.set(e.clientX)} onMouseLeave={() => mouse.set(Infinity)}>
        {items.map((it, i) => (it === "sep" ? <span className="dsep" key={i} /> : <Dk key={it.label} mouse={mouse} item={it} theme={theme} />))}
      </nav>
    </div>
  );
}
