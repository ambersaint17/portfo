import { SITE } from "@/lib/site";
import Mosaic from "./Mosaic";

export default function Footer() {
  return (
    <footer className="footer">
      <Mosaic />
      <div className="foot"><div className="wrap" style={{ display: "flex", justifyContent: "space-between", gap: 28, flexWrap: "wrap" }}>
        <p>Amber Saint. Project manager, Discord server administrator and bot developer. GMT+5:30.</p>
        <div className="fl">
          <a href={SITE.github} target="_blank" rel="noopener">GitHub</a><a href={SITE.youtube} target="_blank" rel="noopener">YouTube</a><a href={SITE.x} target="_blank" rel="noopener">X</a>
          <a href={SITE.discordProfile} target="_blank" rel="noopener">Discord</a><a href={`mailto:${SITE.email}`}>Email</a><a href="/llms.txt">llms.txt</a>
        </div>
      </div></div>
    </footer>
  );
}
