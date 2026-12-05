import { profile } from "@/data/content";

export default function Footer() {
  return (
    <footer className="relative border-t border-white/10">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-8 text-sm text-fog md:px-[7vw]">
        <p>{profile.name}. Built with Next.js and three.js, hosted on Vercel.</p>
        <a href="#top" className="font-display font-semibold text-white hover:text-violet-soft">
          Back to top
        </a>
      </div>
    </footer>
  );
}
