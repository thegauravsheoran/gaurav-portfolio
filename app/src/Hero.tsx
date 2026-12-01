
import Link from "next/link";
import {
    ArrowDown,
    ArrowUpRight,
    Code2,
    Download,
    MapPin,
    Phone,
    Sparkles,
} from "lucide-react";
import { siGithub, siGmail, siLinkerd } from "simple-icons/icons";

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
            className="h-[16px] w-[16px] fill-current"
        >
            <path d={path} />
        </svg>
    );
}

const technologies = [
    "React",
    "TypeScript",
    "Next.js",
    "Tailwind",
    "Redux",
    "React Query",
];

export default function Hero() {
    return (
        <section
            id="home"
            className="relative flex min-h-[850px] items-center overflow-hidden pb-20 pt-36 sm:min-h-[900px] sm:pt-32"
        >
            <div className="subtle-grid pointer-events-none absolute inset-0 opacity-60" />

            <div className="pointer-events-none absolute right-[-180px] top-[12%] h-[480px] w-[480px] rounded-full bg-violet-600/[0.10] blur-[130px]" />

            <div className="pointer-events-none absolute bottom-[5%] left-[-180px] h-[400px] w-[400px] rounded-full bg-indigo-600/[0.09] blur-[120px]" />

            <div className="container-width relative z-10 grid items-center gap-16 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12">
                <div>
                    <div className="eyebrow mb-8">
                        <span className="eyebrow-dot" />
                        <span className="text-[12px]">FRONTEND ENGINEER · 3+ YEARS EXPERIENCE</span>
                    </div>

                    <h1 className="max-w-[700px] text-[46px] font-semibold leading-[1.08] tracking-[-0.055em] text-[#f4f1ff] sm:text-6xl lg:text-[68px]">
                        Hey, I'm
                        <br />
                        Gaurav <span className="text-gradient">Sheoran.</span>
                    </h1>



                    <div className="mt-7 flex flex-wrap items-baseline gap-x-2 text-[21px] font-medium leading-[1.4] tracking-tight text-[#c9c3dc] sm:text-[25px]">
                        <span className="shrink-0">I build</span>

                        <span className="role-rotator">
                            <span className="role-rotator-inner">
                                <span>scalable web products.</span>
                                <span>beautiful interfaces.</span>
                                <span>meaningful experiences.</span>
                                <span>scalable web products.</span>
                            </span>
                        </span>
                    </div>

                    <p className="mt-4 max-w-[540px] text-[14px] leading-7 text-[#a4a3b5] sm:text-[15px]">
                        I'm a frontend engineer who enjoys turning complex problems into
                        intuitive, high-performance products. I work across the stack of
                        modern frontend technologies to build experiences that are
                        thoughtful, reliable, and ready for production.
                    </p>

                    <div className="mt-6 flex flex-wrap items-center gap-2 text-[12px] text-[#9290a7]">
                        <span className="flex items-center gap-1.5">
                            <MapPin size={15} className="text-violet-300" />
                            <span className="text-[14px]">India</span>
                        </span>
                        <span className="text-[#48445a] text-[14px]">/</span>
                        <span className="text-[14px]">Remote-friendly</span>
                    </div>

                    <div className="mt-5 flex flex-wrap items-center gap-3">
                        <Link
                            href="#work"
                            className="purple-button group flex items-center gap-2 rounded-xl px-5 py-3.5 text-[14px] font-semibold"
                        >
                            Explore my work
                            <ArrowUpRight
                                size={17}
                                className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                            />
                        </Link>

                        <a
                            href="/resume/Gaurav_Sheoran.pdf"
                            download
                            className="flex items-center gap-2 rounded-xl border border-violet-300/[0.18] bg-white/[0.025] px-5 py-3.5 text-[14px] font-semibold text-[#d8d3e8] transition hover:border-violet-300/40 hover:bg-violet-400/[0.08] hover:text-white"
                        >
                            <Download size={14} />
                            Download resume
                        </a>
                    </div>

                    <div className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-3">

                        <a
                            href="mailto:thegauravsheoran@gmail.com"
                            className="flex items-center gap-2 text-[12px] text-[#9290a7] transition hover:text-violet-200"
                        >
                            <BrandIcon path={siGmail.path} label="Email" />
                            thegauravsheoran@gmail.com
                        </a>

                        <Link
                            href="https://github.com/thegauravsheoran"
                            target="_blank"
                            rel="noreferrer"
                            className="flex items-center gap-2 text-[12px] text-[#9290a7] transition hover:text-violet-200"
                        >
                            <BrandIcon path={siGithub.path} label="GitHub" />
                            GitHub
                        </Link>

                        <Link
                            href="https://linkedin.com/in/gaurav-sheoran"
                            target="_blank"
                            rel="noreferrer"
                            className="flex items-center gap-2 text-[12px] text-[#9290a7] transition hover:text-violet-200"
                        >
                            <BrandIcon path={siLinkerd.path} label="LinkedIn" />
                            LinkedIn
                        </Link>

                    </div>
                </div>

                <div className="relative mx-auto w-full max-w-[440px] lg:ml-auto">
                    <div className="pointer-events-none absolute -inset-8 rounded-[40px] bg-gradient-to-br from-violet-600/[0.14] via-indigo-500/[0.08] to-transparent blur-3xl" />

                    <div className="glass-panel purple-glow relative rounded-[26px] p-3">
                        <div className="flex items-center justify-between border-b border-violet-200/[0.09] px-3 pb-4 pt-2">
                            <div className="flex items-center gap-2">
                                <span className="h-2.5 w-2.5 rounded-full bg-[#f87171]/80" />
                                <span className="h-2.5 w-2.5 rounded-full bg-[#fbbf24]/80" />
                                <span className="h-2.5 w-2.5 rounded-full bg-[#a78bfa]" />
                            </div>

                            <span className="text-[10px] tracking-wide text-[#77758d]">
                                gaurav.tsx
                            </span>

                            <Code2 size={15} className="text-violet-300" />
                        </div>

                        <div className="px-4 py-6 sm:px-6 sm:py-8">
                            <div className="mb-7 flex items-center gap-3">
                                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-violet-300/20 bg-gradient-to-br from-violet-500/25 to-indigo-500/20 text-lg font-bold text-violet-200">
                                    GS
                                </div>

                                <div>
                                    <p className="text-sm font-semibold text-[#f4f1ff]">
                                        Gaurav Sheoran
                                    </p>
                                    <p className="mt-1 text-[11px] text-[#9290a7]">
                                        Frontend Engineer
                                    </p>
                                </div>
                            </div>

                            <div className="space-y-3 font-mono text-[11px] leading-6 sm:text-[12px]">
                                <p className="text-[#77758d]">
                                    <span className="text-violet-300">const</span> engineer = {"{"}
                                </p>

                                <div className="pl-5">
                                    <p>
                                        <span className="text-indigo-300">name</span>
                                        <span className="text-[#9290a7]">: </span>
                                        <span className="text-emerald-300">"Gaurav"</span>,
                                    </p>
                                    <p>
                                        <span className="text-indigo-300">role</span>
                                        <span className="text-[#9290a7]">: </span>
                                        <span className="text-emerald-300">"Frontend Engineer"</span>,
                                    </p>
                                    <p>
                                        <span className="text-indigo-300">experience</span>
                                        <span className="text-[#9290a7]">: </span>
                                        <span className="text-amber-200">3+</span>,
                                    </p>
                                    <p>
                                        <span className="text-indigo-300">focus</span>
                                        <span className="text-[#9290a7]">: </span>
                                        <span className="text-emerald-300">"Product engineering"</span>,
                                    </p>
                                    <p>
                                        <span className="text-indigo-300">mindset</span>
                                        <span className="text-[#9290a7]">: </span>
                                        <span className="text-emerald-300">"Build with purpose"</span>
                                    </p>
                                </div>

                                <p className="text-[#77758d]">{"};"}</p>
                            </div>

                            <div className="my-7 h-px bg-violet-200/[0.09]" />

                            <div className="mb-3 flex items-center gap-2">
                                <Sparkles size={13} className="text-violet-300" />
                                <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#aaa4c1]">
                                    Core technologies
                                </span>
                            </div>

                            <div className="flex flex-wrap gap-2">
                                {technologies.map((technology) => (
                                    <span
                                        key={technology}
                                        className="rounded-lg border border-violet-300/[0.13] bg-violet-400/[0.055] px-2.5 py-1.5 text-[10px] text-[#c7c0dd] transition hover:border-violet-300/30 hover:bg-violet-400/[0.12]"
                                    >
                                        {technology}
                                    </span>
                                ))}
                            </div>

                            <div className="mt-7 flex items-center justify-between rounded-xl border border-violet-300/[0.12] bg-violet-400/[0.045] px-3.5 py-3">
                                <div className="flex items-center gap-2">
                                    <span className="relative flex h-2 w-2">
                                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-violet-300 opacity-40" />
                                        <span className="relative inline-flex h-2 w-2 rounded-full bg-violet-300" />
                                    </span>
                                    <span className="text-[10px] text-[#c7c0dd]">
                                        Open to opportunities
                                    </span>
                                </div>
                                <span className="text-[10px] text-violet-300">
                                    2026
                                </span>
                            </div>
                        </div>
                    </div>

                    <div className="float-slow glass-panel absolute -bottom-7 -left-5 rounded-2xl px-4 py-3 shadow-xl sm:-left-9">
                        <p className="text-[22px] font-semibold tracking-tight text-gradient">
                            3+
                        </p>
                        <p className="mt-0.5 text-[10px] text-[#a4a3b5]">
                            Years building products
                        </p>
                    </div>

                    <div className="float-slow absolute -right-3 top-16 flex h-12 w-12 items-center justify-center rounded-2xl border border-violet-300/20 bg-[#171528] text-violet-200 shadow-[0_0_30px_rgba(139,92,246,0.16)] sm:-right-6">
                        <Code2 size={20} />
                    </div>
                </div>
            </div>

            <a
                href="#work"
                aria-label="Scroll to selected work"
                className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[#77758d] transition hover:text-violet-200 sm:flex"
            >
                <span className="text-[9px] uppercase tracking-[0.2em]">
                    Scroll to explore
                </span>
                <ArrowDown size={14} className="animate-bounce" />
            </a>
        </section>
    );
}
