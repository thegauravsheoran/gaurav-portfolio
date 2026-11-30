
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { siGithub, siLinkerd } from "simple-icons/icons";

function BrandIcon({
  path,
  label,
}: {
  path: string;
  label: string;
}) {
  return (
    <svg
      role="img"
      aria-label={label}
      viewBox="0 0 24 24"
      className="h-[17px] w-[17px] fill-current"
    >
      <path d={path} />
    </svg>
  );
}

const navLinks = [
  { label: "Work", href: "#work" },
  { label: "Experience", href: "#experience" },
  { label: "Stack", href: "#stack" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-5">
      <nav className="mx-auto flex max-w-[1120px] items-center justify-between rounded-2xl border border-violet-300/[0.12] bg-[#10111c]/85 px-4 py-3 shadow-[0_12px_50px_rgba(0,0,0,0.28)] backdrop-blur-xl sm:px-5">
        <Link
          href="#home"
          aria-label="Gaurav Sheoran home"
          className="group flex items-center gap-2.5"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-violet-300/20 bg-gradient-to-br from-violet-500/25 to-indigo-500/20 text-sm font-bold text-violet-200 shadow-[0_0_22px_rgba(139,92,246,0.13)] transition group-hover:border-violet-300/40">
            GS
          </span>
          <span className="hidden text-sm font-semibold tracking-tight text-[#f4f1ff] sm:block">
            gaurav<span className="text-violet-300">.</span>
          </span>
        </Link>

        <div className="hidden items-center gap-7 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-[12px] font-medium text-[#a4a3b5] transition hover:text-violet-200"
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-3 sm:gap-4">
          <Link
            href="https://github.com/thegauravsheoran"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="text-[#9290a7] transition hover:text-violet-200"
          >
            <BrandIcon path={siGithub.path} label="GitHub" />
          </Link>

          <Link
            href="https://linkedin.com/in/gaurav-sheoran"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="text-[#9290a7] transition hover:text-violet-200"
          >
            <BrandIcon path={siLinkerd.path} label="LinkedIn" />
          </Link>

          <Link
            href="mailto:thegauravsheoran@gmail.com"
            className="group flex items-center gap-1.5 rounded-xl border border-violet-300/20 bg-violet-400/[0.09] px-3 py-2 text-[11px] font-semibold text-violet-100 transition hover:border-violet-300/40 hover:bg-violet-400/[0.16] sm:px-3.5"
          >
            Let's talk
            <ArrowUpRight
              size={13}
              className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </Link>
        </div>
      </nav>
    </header>
  );
}
