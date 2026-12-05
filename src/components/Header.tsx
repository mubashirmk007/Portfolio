import { profile } from "@/data/content";

const links = [
  { href: "#about", label: "About" },
  { href: "#work", label: "Work" },
  { href: "#contact", label: "Contact" },
];

export default function Header() {
  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-40 bg-gradient-to-b from-black/85 via-black/50 to-transparent">
      <div className="mx-auto flex items-start justify-between px-6 py-5 md:px-12">
        <a href="#top" className="pointer-events-auto font-display text-sm font-bold tracking-wide">
          Mubshir
        </a>
        <nav aria-label="Primary" className="pointer-events-auto">
          <ul className="flex items-center gap-5 font-display text-[0.68rem] font-semibold uppercase tracking-[0.2em] sm:gap-9 sm:text-xs">
            {links.map((l) => (
              <li key={l.href} className={l.label === "About" ? "hidden sm:block" : undefined}>
                <a href={l.href} className="text-white/85 transition-colors hover:text-violet">
                  {l.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href={profile.resume}
                download
                className="rounded-full border border-white/30 px-3 py-1 text-white transition-colors hover:border-violet hover:text-violet"
              >
                Resume
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
