"use client";
import { useEffect, useRef } from "react";

/* A strip of pixel squares along the footer, coloured from the site's palette (after Oriel's mosaic edge). Drawn once; redrawn on resize. */
const COLORS = ["#1F3BFF", "#5C7BFF", "#8FE3D4", "#7BD389", "#FFC83D", "#FF8A3D", "#FF7AA8", "#1F3BFF"];
export default function Mosaic() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current!; const ctx = cv.getContext("2d")!; const CELL = 14;
    const draw = () => {
      const w = Math.ceil(cv.clientWidth / CELL), h = 6; cv.width = w; cv.height = h; let seed = 11;
      const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
      for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
        if (rnd() > 0.35 + (y / h) * 0.75) continue;
        const f = (x / w) * (COLORS.length - 1) + (rnd() - 0.5) * 1.6; const c = COLORS[Math.min(COLORS.length - 1, Math.max(0, Math.round(f)))];
        ctx.fillStyle = c; ctx.globalAlpha = 0.55 + rnd() * 0.45; ctx.fillRect(x, y, 1, 1);
      }
    };
    draw(); const ro = new ResizeObserver(draw); ro.observe(cv); return () => ro.disconnect();
  }, []);
  return <canvas ref={ref} className="mosaic" aria-hidden="true" />;
}
