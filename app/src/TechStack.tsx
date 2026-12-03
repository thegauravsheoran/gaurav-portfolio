
import {
    Code2,
    Layers3,
    Database,
    BarChart3,
    Wrench,
    Cloud,
} from "lucide-react";
import {
    siReact,
    siTypescript,
    siJavascript,
    siNextdotjs,
    siTailwindcss,
    siRedux,
    siTanstack,
    siVite,
    siHtml5,
    siCss,
    siNodedotjs,
    siExpress,
    siMongodb,
    siPostgresql,
    siGit,
    siGithub,
    siDocker,
    siGooglecloud,
    siJest,
    siWebpack,
    siChartdotjs,
} from "simple-icons/icons";

type Skill = {
    name: string;
    icon?: string;
    color?: string;
};

type SkillCategory = {
    title: string;
    description: string;
    icon: React.ElementType;
    skills: Skill[];
};

const categories: SkillCategory[] = [
    {
        title: "Frontend Development",
        description: "Building modern, responsive user experiences",
        icon: Code2,
        skills: [
            { name: "React.js", icon: siReact.path, color: "#61DAFB" },
            { name: "TypeScript", icon: siTypescript.path, color: "#3178C6" },
            { name: "JavaScript", icon: siJavascript.path, color: "#F7DF1E" },
            { name: "Next.js", icon: siNextdotjs.path },
            { name: "HTML5", icon: siHtml5.path, color: "#E34F26" },
            { name: "CSS3", icon: siCss.path, color: "#1572B6" },
            { name: "Tailwind CSS", icon: siTailwindcss.path, color: "#06B6D4" },
            { name: "Vite", icon: siVite.path, color: "#646CFF" },
        ],
    },
    {
        title: "State & Data Management",
        description: "Managing application state and server data",
        icon: Layers3,
        skills: [
            { name: "Redux Toolkit", icon: siRedux.path, color: "#764ABC" },
            { name: "TanStack Query", icon: siTanstack.path, color: "#FF4154" },
            { name: "Zustand" },
            { name: "Context API" },
        ],
    },
    {
        title: "Backend & Databases",
        description: "Understanding APIs and application data layers",
        icon: Database,
        skills: [
            { name: "Node.js", icon: siNodedotjs.path, color: "#5FA04E" },
            { name: "Express.js", icon: siExpress.path },
            { name: "MongoDB", icon: siMongodb.path, color: "#47A248" },
            { name: "PostgreSQL", icon: siPostgresql.path, color: "#4169E1" },
        ],
    },
    {
        title: "Data Visualization",
        description: "Turning complex data into clear insights",
        icon: BarChart3,
        skills: [
            { name: "Highcharts" ,icon:siChartdotjs.path, color:"#a12222"},
        ],
    },
    {
        title: "Tools & Testing",
        description: "Development workflows and quality",
        icon: Wrench,
        skills: [
            { name: "Git", icon: siGit.path, color: "#F05032" },
            { name: "GitHub", icon: siGithub.path },
            { name: "Jest", icon: siJest.path, color: "#C21325" },
            { name: "Webpack", icon: siWebpack.path, color: "#8DD6F9" },
        ],
    },
    {
        title: "Cloud & Deployment",
        description: "Shipping and managing applications",
        icon: Cloud,
        skills: [
            { name: "Docker", icon: siDocker.path, color: "#2496ED" },
            { name: "Google Cloud", icon: siGooglecloud.path, color: "#4285F4" },
            { name: "Vercel" },
        ],
    },
];

function SkillIcon({ skill }: { skill: Skill }) {
    if (!skill.icon) {
        return (
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-violet-400/10 text-[11px] font-bold text-violet-200">
                {skill.name.charAt(0)}
            </span>
        );
    }

    return (
        <svg
            viewBox="0 0 24 24"
            aria-hidden="true"
            className="h-6 w-6 shrink-0"
            style={{ fill: skill.color || "currentColor" }}
        >
            <path d={skill.icon} />
        </svg>
    );
}

export default function TechStack() {
    return (
        <section id="stack" className="relative py-14 sm:py-20">
            <div className="container-width">
                <div className="mb-14 max-w-2xl">
                    <div className="eyebrow mb-5">
                        <span className="eyebrow-dot" />
                        TOOLS OF THE TRADE
                    </div>

                    <h2 className="text-3xl font-semibold tracking-[-0.045em] text-[#f4f1ff] sm:text-5xl">
                        My technical
                        <br />
                        <span className="text-gradient">toolkit.</span>
                    </h2>

                    <p className="mt-5 max-w-xl text-sm leading-7 text-[#a4a3b5] sm:text-[15px]">
                        The technologies and tools I use to turn ideas into reliable,
                        scalable, and polished digital products.
                    </p>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {categories.map((category, index) => {
                        const CategoryIcon = category.icon;

                        return (
                            <article
                                key={category.title}
                                className="glass-panel group rounded-2xl p-5 transition duration-300 hover:-translate-y-1 hover:border-violet-300/25 sm:p-6"
                            >
                                <div className="mb-5 flex items-center justify-between">
                                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-violet-300/15 bg-violet-400/[0.08] text-violet-200 transition group-hover:border-violet-300/30 group-hover:bg-violet-400/[0.14]">
                                        <CategoryIcon size={19} />
                                    </div>

                                    <span className="font-mono text-[10px] text-[#77748e]">
                                        0{index + 1}
                                    </span>
                                </div>

                                <h3 className="text-[15px] font-semibold text-[#f4f1ff]">
                                    {category.title}
                                </h3>

                                <p className="mt-2 min-h-10 text-[11px] leading-5 text-[#9290a7]">
                                    {category.description}
                                </p>

                                <div className="mt-5 flex flex-wrap gap-2">
                                    {category.skills.map((skill) => (
                                        <div
                                            key={skill.name}
                                            className="flex items-center gap-2 rounded-lg border border-violet-300/[0.10] bg-white/[0.025] px-2.5 py-2 transition hover:border-violet-300/25 hover:bg-violet-400/[0.07]"
                                            title={skill.name}
                                        >
                                            <SkillIcon skill={skill} />
                                            <span className="text-[10px] font-medium text-[#c4c0d5]">
                                                {skill.name}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </article>
                        );
                    })}
                </div>

                <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-violet-300/10 bg-violet-400/[0.035] p-5 sm:flex-row sm:items-center sm:px-7">
                    <div>
                        <p className="text-sm font-semibold text-[#e8e2fa]">
                            Always learning. Always building.
                        </p>
                        <p className="mt-1 text-xs text-[#9290a7]">
                            Exploring better ways to build modern web experiences.
                        </p>
                    </div>

                    <span className="flex items-center gap-2 text-[11px] font-medium text-violet-200">
                        <span className="h-2 w-2 rounded-full bg-violet-400 shadow-[0_0_10px_rgba(167,139,250,0.7)]" />
                        Open to new technologies
                    </span>
                </div>
            </div>
        </section>
    );
}
