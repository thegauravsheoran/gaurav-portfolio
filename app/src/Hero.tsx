
import {
  ArrowDown,
  ArrowUpRight,
  Code2,
  Download,
  MapPin,
  Sparkles,
} from "lucide-react";

import { siGithub, siLinkerd } from "simple-icons/icons";

const technologies = [
  "React",
  "TypeScript",
  "Next.js",
  "JavaScript",
  "Tailwind CSS",
  "Redux Toolkit",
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
      width="20"
      height="20"
      fill="currentColor"
      role="img"
      aria-label={label}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d={path} />
    </svg>
  );
}

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center pb-16 pt-32"
    >
      <div className="container-width grid items-center gap-14 lg:grid-cols-[1.15fr_0.85fr]">

        {/* LEFT CONTENT */}
        <div className="relative z-10">

          <div className="eyebrow mb-7">
            <span className="eyebrow-dot" />
            SOFTWARE ENGINEER · OPEN TO OPPORTUNITIES
          </div>

          <h1 className="max-w-3xl text-5xl font-semibold leading-[1.08] tracking-[-0.055em] sm:text-6xl lg:text-[76px]">
            Hey, I'm
            <br />
            <span className="text-gradient">
              Gaurav Sheoran.
            </span>
          </h1>

          <div className="mt-7 text-xl font-medium tracking-tight sm:text-2xl">
            <span className="text-[#929b94]">
              I build{" "}
            </span>

            <span className="role-rotator">
              <span>scalable web products.</span>
              <span>beautiful interfaces.</span>
              <span>meaningful experiences.</span>
            </span>
          </div>

          <p className="mt-7 max-w-[540px] text-[15px] leading-8 text-[#929b94]">
            Frontend Engineer with 3+ years of experience turning complex
            ideas into intuitive, high-performance digital products.
            Focused on React, TypeScript and building experiences people
            actually love to use.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-2 text-xs text-[#929b94]">
            <MapPin size={14} className="text-[#b7f77a]" />
            India

            <span className="mx-2 h-1 w-1 rounded-full bg-white/20" />

            <span>Remote-friendly</span>
          </div>

          {/* CTA BUTTONS */}
          <div className="mt-9 flex flex-wrap items-center gap-3">

            <a
              href="#work"
              className="flex items-center gap-2 rounded-full bg-[#b7f77a] px-6 py-3.5 text-sm font-bold text-[#10150d] transition-all hover:-translate-y-1 hover:shadow-[0_8px_30px_rgba(183,247,122,0.2)]"
            >
              Explore my work
              <ArrowUpRight size={17} />
            </a>

            <a
              href="/resume/Gaurav_Sheoran.pdf"
              download
              className="flex items-center gap-2 rounded-full border border-white/10 px-6 py-3.5 text-sm font-semibold text-white transition-all hover:border-[#b7f77a]/50 hover:text-[#b7f77a]"
            >
              <Download size={16} />
              Resume
            </a>

          </div>

          {/* SOCIAL LINKS */}
          <div className="mt-9 flex flex-wrap items-center gap-5">

            <a
              href="https://github.com/thegauravsheoran"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="text-[#929b94] transition-colors hover:text-[#b7f77a]"
            >
              <BrandIcon path={siGithub.path} label="GitHub" />
            </a>

            <a
              href="https://linkedin.com/in/gaurav-sheoran"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="text-[#929b94] transition-colors hover:text-[#b7f77a]"
            >
              <BrandIcon path={siLinkerd.path} label="LinkedIn" />
            </a>

            <a
              href="mailto:thegauravsheoran@gmail.com"
              className="text-xs text-[#929b94] transition-colors hover:text-[#b7f77a]"
            >
              thegauravsheoran@gmail.com
            </a>

          </div>
        </div>

        {/* RIGHT VISUAL PANEL */}
        <div className="relative mx-auto w-full max-w-[470px]">

          <div className="absolute -inset-8 rounded-full bg-[#b7f77a]/[0.06] blur-[70px]" />

          <div className="glass-panel float-slow relative overflow-hidden rounded-2xl">

            {/* Window header */}
            <div className="flex items-center justify-between border-b border-white/[0.07] px-5 py-4">

              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-[#ff625a]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#f5c451]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#75d879]" />
              </div>

              <span className="font-mono text-[10px] text-[#657067]">
                gaurav / profile.ts
              </span>

              <Code2 size={15} className="text-[#b7f77a]" />
            </div>

            <div className="space-y-6 p-6 sm:p-8">

              {/* Profile heading */}
              <div>
                <div className="mb-3 flex items-center gap-2 text-xs text-[#929b94]">
                  <Sparkles size={14} className="text-[#b7f77a]" />
                  DEVELOPER PROFILE
                </div>

                <h2 className="text-3xl font-semibold tracking-tight">
                  Building with
                  <br />
                  <span className="text-[#b7f77a]">
                    purpose & precision.
                  </span>
                </h2>
              </div>

              {/* Developer code card */}
              <div className="rounded-xl border border-white/[0.07] bg-black/25 p-4 font-mono text-xs leading-7">

                <div className="text-[#69746b]">
                  <span className="text-[#b7f77a]">const</span>{" "}
                  engineer = {"{"}
                </div>

                <div className="pl-5">
                  <span className="text-[#b7f77a]">name</span>:{" "}
                  <span className="text-[#e7b982]">
                    "Gaurav Sheoran"
                  </span>,
                </div>

                <div className="pl-5">
                  <span className="text-[#b7f77a]">role</span>:{" "}
                  <span className="text-[#e7b982]">
                    "Frontend Engineer"
                  </span>,
                </div>

                <div className="pl-5">
                  <span className="text-[#b7f77a]">experience</span>:{" "}
                  <span className="text-[#e7b982]">
                    "3+ years"
                  </span>,
                </div>

                <div className="pl-5">
                  <span className="text-[#b7f77a]">focus</span>: [
                </div>

                <div className="pl-10 text-[#e7b982]">
                  "Product Engineering",
                  <br />
                  "Frontend Architecture",
                  <br />
                  "Performance & UX"
                </div>

                <div className="pl-5">],</div>

                <div className="text-[#69746b]">
                  {"};"}
                </div>
              </div>

              {/* Technologies */}
              <div>
                <div className="mb-3 text-[10px] font-bold tracking-[0.16em] text-[#69746b]">
                  CORE TECHNOLOGIES
                </div>

                <div className="flex flex-wrap gap-2">
                  {technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-white/[0.08] bg-white/[0.025] px-3 py-2 text-[11px] text-[#c4ccc5]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Availability */}
              <div className="flex items-center justify-between border-t border-white/[0.07] pt-4">

                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-[#b7f77a]" />

                  <span className="text-xs text-[#a3ada5]">
                    Open to opportunities
                  </span>
                </div>

                <span className="font-mono text-[10px] text-[#657067]">
                  INDIA · REMOTE
                </span>

              </div>
            </div>
          </div>

          {/* Floating experience badge */}
          <div className="absolute -bottom-5 -left-5 hidden items-center gap-3 rounded-xl border border-white/10 bg-[#151b17] px-4 py-3 shadow-xl sm:flex">

            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#b7f77a]/10 text-[#b7f77a]">
              <Code2 size={18} />
            </div>

            <div>
              <div className="text-sm font-semibold">
                3+ Years
              </div>

              <div className="text-[10px] text-[#929b94]">
                Building for the web
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#work"
        className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 items-center gap-2 text-[10px] tracking-[0.18em] text-[#69746b] transition-colors hover:text-[#b7f77a] md:flex"
      >
        SCROLL TO EXPLORE
        <ArrowDown size={13} />
      </a>
    </section>
  );
}
