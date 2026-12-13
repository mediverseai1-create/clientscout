// Inline SVG icons, so no emoji or symbol characters are needed.
const paths = {
  check: "M5 13l4 4L19 7", cross: "M6 6l12 12M18 6L6 18", menu: "M4 7h16M4 12h16M4 17h16",
  spark: "M12 3l2.2 6.8L21 12l-6.8 2.2L12 21l-2.2-6.8L3 12l6.8-2.2z", circle: "M12 5a7 7 0 1 0 0 14 7 7 0 0 0 0-14z", chevron: "M6 9l6 6 6-6",
};
export function Icon({ name, className = "" }: { name: keyof typeof paths; className?: string }) {
  return <svg className={`inline-block h-[1.1em] w-[1.1em] shrink-0 align-[-0.15em] ${className}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d={paths[name]}/></svg>;
}
