import { ICONS, type IconName } from "@/lib/icons";

/** Rune Icons, pixelated style. Inherits colour from the surrounding text. */
export default function Icon({ name, size = 20, className }: { name: IconName; size?: number; className?: string }) {
  const i = ICONS[name];
  return <svg className={className} width={size} height={size} viewBox={i.vb} fill="none" aria-hidden="true" dangerouslySetInnerHTML={{ __html: i.m }} />;
}
