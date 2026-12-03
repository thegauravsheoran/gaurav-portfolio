
import Link from "next/link";
import {
  ArrowUpRight,
  Mail,
  Download,
} from "lucide-react";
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
      className="h-4 w-4 shrink-0 fill-current"
    >
      <path d={path} />
    </svg>
  );
}

export default function Contact() {
  return (
    <>
      <section
        id="contact"
        className="relative overflow-hidden py-14 sm:py-20"
      >
        {/* Background glow */}
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-600/[0.09] blur-[130px]" />

        <div className="container-width relative z-10">
          <div className="glass-panel purple-glow relative overflow-hidden rounded-3xl px-6 py-14 text-center sm:px-12 sm:py-20">
            <div className="subtle-grid pointer-events-none absolute inset-0 opacity-30" />

            <div className="relative z-10 mx-auto max-w-3xl">
              {/* Section heading */}
              <div className="eyebrow mb-7 justify-center">
                <span className="eyebrow-dot" />
                LET'S CONNECT
              </div>

              <h2 className="text-4xl font-semibold leading-[1.12] tracking-[-0.055em] text-[#f4f1ff] sm:text-6xl">
                Have a project in
                <br />
                mind? <span className="text-gradient">Let's talk.</span>
              </h2>

              <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-[#a4a3b5] sm:text-[15px]">
                I'm always interested in connecting with people building
                ambitious products, solving meaningful problems, and creating
                great user experiences. Have an opportunity or just want to
                say hello? My inbox is open.
              </p>

              {/* CTA buttons */}
              <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
                <a
                  href="mailto:thegauravsheoran@gmail.com"
                  className="purple-button group flex w-full items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold sm:w-auto"
                >
                  <Mail size={16} />
                  Get in touch
                  <ArrowUpRight
                    size={16}
                    className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </a>

                <a
                  href="/resume/Gaurav_Sheoran.pdf"
                  target="_blank"
                  rel="noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-violet-300/20 bg-violet-400/[0.06] px-6 py-3.5 text-sm font-semibold text-violet-100 transition hover:border-violet-300/40 hover:bg-violet-400/[0.12] sm:w-auto"
                >
                  <Download size={16} />
                  Download resume
                </a>
              </div>

              {/* Divider */}
              <div className="mx-auto mt-12 h-px max-w-md bg-gradient-to-r from-transparent via-violet-300/20 to-transparent" />

              {/* Social links */}
              <div className="mt-8 flex flex-wrap items-center justify-center gap-x-7 gap-y-4">
                <Link
                  href="https://github.com/thegauravsheoran"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub profile"
                  className="flex items-center gap-2 text-xs text-[#9290a7] transition hover:text-violet-200"
                >
                  <BrandIcon path={siGithub.path} label="GitHub" />
                  GitHub
                  <ArrowUpRight size={12} />
                </Link>

                <Link
                  href="https://linkedin.com/in/gaurav-sheoran"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn profile"
                  className="flex items-center gap-2 text-xs text-[#9290a7] transition hover:text-violet-200"
                >
                  <BrandIcon path={siLinkerd.path} label="LinkedIn" />
                  LinkedIn
                  <ArrowUpRight size={12} />
                </Link>

                <a
                  href="mailto:thegauravsheoran@gmail.com"
                  className="flex items-center gap-2 text-xs text-[#9290a7] transition hover:text-violet-200"
                >
                  <Mail size={15} />
                  Email
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-violet-300/[0.09] py-7">
        <div className="container-width flex flex-col items-center justify-between gap-4 sm:flex-row">
          <Link
            href="#home"
            className="text-sm font-semibold tracking-tight text-[#e8e2fa]"
          >
            gaurav<span className="text-violet-300">.</span>
          </Link>

          <p className="text-center text-[11px] text-[#77748e]">
            Designed & built by Gaurav Sheoran · © 2026
          </p>

          <a
            href="mailto:thegauravsheoran@gmail.com"
            className="flex items-center gap-2 text-[11px] text-[#9290a7] transition hover:text-violet-200"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-violet-400" />
            Available for opportunities
          </a>
        </div>
      </footer>
    </>
  );
}
