
import Link from "next/link";
import {
  ArrowUpRight,
  ExternalLink,
  Play,
  Layers3,
  Sparkles,
  Video,
} from "lucide-react";

const projects = [
  {
    number: "02",
    name: "Food Delivery App",
    category: "Web Application",
    description:
      "A food ordering experience focused on intuitive browsing and a smooth customer journey.",
    href: "https://food-delivery-app-ashen-beta.vercel.app/",
    technologies: ["React", "Frontend", "Web Application"],
    accent: "from-indigo-500/20 via-violet-500/10 to-transparent",
    icon: "🍽️",
  },
  {
    number: "03",
    name: "Real-time Chat App",
    category: "Interactive Application",
    description:
      "A real-time messaging experience built around responsive interactions and a clean interface.",
    href: "https://react-realtime-chat-app-beta.vercel.app/",
    technologies: ["React", "Real-time UI", "Web Application"],
    accent: "from-violet-500/20 via-fuchsia-500/10 to-transparent",
    icon: "💬",
  },
];

function ProjectLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      target="_blank"
      rel="noreferrer"
      className="group inline-flex items-center gap-2 text-xs font-semibold text-violet-200 transition hover:text-white"
    >
      {children}
      <ArrowUpRight
        size={14}
        className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
      />
    </Link>
  );
}

export default function SelectedWork() {
  return (
    <section
      id="work"
      className="container-width section-divider border-t py-14 sm:py-20"
    >
      {/* Section heading */}
      <div className="mb-12 flex flex-col justify-between gap-5 sm:mb-16 sm:flex-row sm:items-end">
        <div>
          <div className="eyebrow mb-6">
            <span className="eyebrow-dot" />
            01 / SELECTED WORK
          </div>

          <h2 className="max-w-2xl text-3xl font-semibold tracking-tight text-[#f4f1ff] sm:text-5xl">
            Things I've built,
            <br />
            <span className="text-gradient">ideas brought to life.</span>
          </h2>

          <p className="mt-5 max-w-xl text-sm leading-7 text-[#a4a3b5]">
            A selection of products and applications I've worked on.
            Each project represents a different problem, challenge,
            and opportunity to build something useful.
          </p>
        </div>

        <div className="hidden items-center gap-2 pb-2 text-xs text-[#9290a7] sm:flex">
          <Layers3 size={15} className="text-violet-300" />
          A few things from my portfolio
        </div>
      </div>

      {/* Featured project */}
      <article className="group relative overflow-hidden rounded-[28px] border border-violet-300/[0.14] bg-[#11121d] shadow-[0_25px_90px_rgba(0,0,0,0.2)] transition duration-300 hover:border-violet-300/25">
        <div className="pointer-events-none absolute -right-40 -top-40 h-[420px] w-[420px] rounded-full bg-violet-600/[0.09] blur-[110px]" />

        <div className="relative grid lg:grid-cols-[1.05fr_0.95fr]">
          {/* Project information */}
          <div className="flex flex-col justify-center p-6 sm:p-10 lg:p-12">
            <div className="mb-7 flex flex-wrap items-center gap-3">
              <span className="rounded-full border border-violet-300/20 bg-violet-400/[0.08] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.13em] text-violet-200">
                Featured project
              </span>

              <span className="flex items-center gap-1.5 text-[11px] text-[#9290a7]">
                <Sparkles size={12} className="text-violet-300" />
                Personal project
              </span>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-violet-300/20 bg-gradient-to-br from-violet-500/20 to-indigo-500/20 text-xl">
                ✳
              </div>

              <div>
                <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-[#77758d]">
                  01 / PRODUCT
                </p>
                <h3 className="mt-1 text-2xl font-semibold tracking-tight text-[#f4f1ff] sm:text-3xl">
                  CareerFlow <span className="text-gradient">AI</span>
                </h3>
              </div>
            </div>

            <p className="mt-7 max-w-lg text-sm leading-7 text-[#aaa7bb]">
              An AI-powered job tracking platform designed to bring structure
              to the job search process. A dedicated workspace to organize
              applications, keep track of progress, and manage your job search
              in one place.
            </p>

            <div className="mt-7">
              <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.15em] text-[#77758d]">
                Technologies
              </p>

              <div className="flex flex-wrap gap-2">
                {[
                  "React",
                  "TypeScript",
                  "Tailwind CSS",
                  "Product UI",
                ].map((item) => (
                  <span
                    key={item}
                    className="rounded-lg border border-violet-300/[0.13] bg-violet-400/[0.055] px-3 py-1.5 text-[10px] text-[#c7c0dd]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-5">
              <ProjectLink href="https://job-tracker-saas-pi.vercel.app/">
                Live project
              </ProjectLink>

              <Link
                href="https://job-tracker-saas-pi.vercel.app/dashboard"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-xs text-[#9290a7] transition hover:text-violet-200"
              >
                <ExternalLink size={13} />
                Open application
              </Link>
            </div>
          </div>

          {/* Video showcase */}
          <div className="relative min-h-[300px] border-t border-violet-300/[0.09] bg-[#0c0d17] p-4 sm:p-7 lg:border-l lg:border-t-0">
            <div className="absolute inset-0 bg-gradient-to-br from-violet-600/[0.08] via-transparent to-indigo-600/[0.08]" />

            <div className="relative flex h-full min-h-[280px] flex-col overflow-hidden rounded-2xl border border-violet-300/[0.14] bg-[#090a12] shadow-2xl">
              <div className="flex items-center justify-between border-b border-white/[0.07] px-4 py-3">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-violet-400" />
                  <span className="text-[10px] font-medium text-[#aaa7bb]">
                    CAREERFLOW AI / PRODUCT TOUR
                  </span>
                </div>

                <Video size={14} className="text-violet-300" />
              </div>

              <video
                className="h-full min-h-[260px] w-full flex-1 bg-[#090a12] object-contain"
                controls
                playsInline
                preload="metadata"
                poster="/images/careerflow-preview.jpg"
              >
                <source
                  src="/videos/careerflow-demo.mp4"
                  type="video/mp4"
                />
                Your browser does not support the video element.
              </video>

              <div className="border-t border-white/[0.07] px-4 py-3">
                <div className="flex items-center justify-between gap-3">
                  <p className="text-[10px] text-[#9290a7]">
                    A closer look at CareerFlow AI
                  </p>
                  <span className="flex items-center gap-1.5 text-[10px] text-violet-300">
                    <Play size={10} />
                    Product demo
                  </span>
                </div>
              </div>
            </div>

            <div className="pointer-events-none absolute -bottom-3 -right-2 h-24 w-24 rounded-full bg-violet-500/10 blur-3xl" />
          </div>
        </div>
      </article>

      {/* Other projects */}
      <div className="mt-7 grid gap-5 md:grid-cols-2">
        {projects.map((project) => (
          <article
            key={project.number}
            className="group relative overflow-hidden rounded-2xl border border-violet-300/[0.12] bg-[#11121d] p-6 transition duration-300 hover:-translate-y-1 hover:border-violet-300/30 hover:bg-[#141525] sm:p-7"
          >
            <div
              className={`pointer-events-none absolute -right-20 -top-20 h-52 w-52 rounded-full bg-gradient-to-br ${project.accent} blur-3xl`}
            />

            <div className="relative">
              <div className="flex items-start justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-violet-300/[0.14] bg-violet-400/[0.07] text-xl">
                  {project.icon}
                </div>

                <span className="text-[10px] font-medium tracking-[0.14em] text-[#77758d]">
                  {project.number}
                </span>
              </div>

              <p className="mt-7 text-[10px] font-semibold uppercase tracking-[0.15em] text-violet-300">
                {project.category}
              </p>

              <h3 className="mt-2 text-xl font-semibold tracking-tight text-[#f4f1ff]">
                {project.name}
              </h3>

              <p className="mt-3 max-w-md text-xs leading-6 text-[#9290a7]">
                {project.description}
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {project.technologies.map((technology) => (
                  <span
                    key={technology}
                    className="rounded-md border border-white/[0.07] bg-white/[0.025] px-2.5 py-1.5 text-[9px] text-[#aaa7bb]"
                  >
                    {technology}
                  </span>
                ))}
              </div>

              <div className="mt-7 border-t border-white/[0.07] pt-5">
                <ProjectLink href={project.href}>
                  View live project
                </ProjectLink>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Bottom note */}
      <div className="mt-10 flex flex-col justify-between gap-4 rounded-2xl border border-violet-300/[0.10] bg-violet-400/[0.035] px-6 py-5 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm font-medium text-[#ded9ed]">
            Interested in how I approach product engineering?
          </p>
          <p className="mt-1 text-xs text-[#9290a7]">
            Let's talk about the problems you're solving.
          </p>
        </div>

        <Link
          href="#contact"
          className="group inline-flex shrink-0 items-center gap-2 text-xs font-semibold text-violet-200 transition hover:text-white"
        >
          Get in touch
          <ArrowUpRight
            size={14}
            className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
        </Link>
      </div>
    </section>
  );
}
