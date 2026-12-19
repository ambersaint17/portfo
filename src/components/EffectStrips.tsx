"use client";
import { useEffect, useRef, useState } from "react";

const FX = [
  { n: "original", src: "/fx/0-original.webp", alt: "Amber's Roblox avatar on an ultramarine backdrop" },
  { n: "dither", src: "/fx/1-dither.webp", alt: "The avatar's face as a blue ordered-dither image" },
  { n: "halftone", src: "/fx/2-halftone.webp", alt: "The avatar as a blue halftone dot print" },
  { n: "ascii", src: "/fx/3-ascii.webp", alt: "The avatar's face drawn in ASCII characters" },
  { n: "pixel", src: "/fx/4-pixel.webp", alt: "The avatar's jacket as a sunset-coloured pixel image" },
  { n: "thermal", src: "/fx/5-thermal.webp", alt: "The avatar's bag as a thermal gradient map" },
  { n: "glitch", src: "/fx/6-scan.webp", alt: "The avatar's face with a glitch scan and colour split" },
];

/* Seven effects of one picture, side by side (after Ditther's effect strips). Hover or tap one to open it; idle, they cycle. */
export default function EffectStrips() {
  const [on, setOn] = useState(0); const held = useRef(false); const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let vis = false; const io = new IntersectionObserver(([e]) => { vis = e.isIntersecting; }); io.observe(box.current!);
    const id = setInterval(() => { if (vis && !held.current && !document.hidden) setOn((n) => (n + 1) % FX.length); }, 2600);
    return () => { clearInterval(id); io.disconnect(); };
  }, []);
  return (
    <div className="strips" ref={box} onMouseEnter={() => (held.current = true)} onMouseLeave={() => (held.current = false)} role="group" aria-label="One picture in seven visual effects">
      {FX.map((f, i) => (
        <button key={f.n} className={`strip ${on === i ? "on" : ""}`} onMouseEnter={() => setOn(i)} onFocus={() => setOn(i)} onClick={() => setOn(i)} aria-label={`${f.n} effect`} aria-pressed={on === i}>
          <img src={f.src} alt={f.alt} width={560} height={1100} loading={i < 2 ? "eager" : "lazy"} decoding="async" />
          <span className="lab">{f.n}</span>
        </button>
      ))}
    </div>
  );
}
