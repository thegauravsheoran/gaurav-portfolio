
import { ArrowUpRight } from "lucide-react";
import { siGithub, siLinkerd } from "simple-icons/icons";

const navigation = [
  { label: "Work", href: "#work" },
  { label: "Experience", href: "#experience" },
  { label: "Stack", href: "#stack" },
  { label: "Contact", href: "#contact" },
];

function BrandIcon({
  path,
  label,
}: {
  path: string;
  label: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="17"
      height="17"
      fill="currentColor"
      role="img"
      aria-label={label}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d={path} />
    </svg>
  );
}

export default function Navbar() {
  return (
    <header className="fixed top-0 z-50 w-full px-4 pt-5">
      <nav className="mx-auto flex max-w-[1120px] items-center justify-between rounded-full border border-white/[0.09] bg-[#0b0e0c]/85 px-5 py-3 shadow-2xl backdrop-blur-xl">

        {/* Logo */}
        <a href="#home" className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#b7f77a] text-sm font-black text-[#10150d]">
            GS
          </span>

          <span className="text-sm font-semibold tracking-wide">
            GAURAV<span className="text-[#b7f77a]">.</span>
          </span>
        </a>

        {/* Navigation links */}
        <div className="hidden items-center gap-7 md:flex">
          {navigation.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-xs font-medium text-[#929b94] transition-colors hover:text-[#b7f77a]"
            >
              {item.label}
            </a>
          ))}
        </div>

        {/* Social links and contact */}
        <div className="flex items-center gap-4">
          <a
            href="https://github.com/thegauravsheoran"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="hidden text-[#929b94] transition-colors hover:text-[#b7f77a] sm:block"
          >
            <BrandIcon path={siGithub.path} label="GitHub" />
          </a>

          <a
            href="https://linkedin.com/in/gaurav-sheoran"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="hidden text-[#929b94] transition-colors hover:text-[#b7f77a] sm:block"
          >
            <BrandIcon path={siLinkerd.path} label="LinkedIn" />
          </a>

          <a
            href="mailto:thegauravsheoran@gmail.com"
            className="flex items-center gap-2 rounded-full bg-[#b7f77a] px-4 py-2 text-xs font-bold text-[#10150d] transition-transform hover:scale-105"
          >
            Let's talk
            <ArrowUpRight size={14} />
          </a>
        </div>
      </nav>
    </header>
  );
}
