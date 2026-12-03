import { ArrowUpRight, BriefcaseBusiness, MapPin } from "lucide-react";

const experiences = [
  {
    company: "VOICEplug AI",
    role: "Frontend Engineer",
    period: "Jun 2025 — Nov 2026",
    location: "Palo Alto, California (Remote)",
    type: "Full-time",
    current: true,
    description:
      "Built and maintained production frontend experiences for AI-powered restaurant products, focusing on usability, performance, and scalable interfaces.",
    highlights: [
      "Developed ReserveVOICE and VOICEIntel, products designed to support restaurant operations and customer interactions.",
      "Built responsive dashboards and data visualizations using React, TypeScript, Vite, Tailwind CSS, and Highcharts.",
      "Contributed to products deployed across 200+ restaurant locations.",
      "Worked closely with product and engineering teams to translate requirements into reliable production features.",
    ],
    technologies: [
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "Highcharts",
    ],
  },
  {
    company: "Codewalla",
    role: "Software Development Engineer",
    period: "Jun 2023 — Feb 2025",
    location: "Pune, India",
    type: "Full-time",
    current: false,
    description:
      "Worked on software development projects with a focus on building frontend interfaces and delivering maintainable application features.",
    highlights: [
      "Developed and enhanced user-facing application features using modern JavaScript and frontend technologies.",
      "Collaborated with team members to implement product requirements and improve application usability.",
      "Worked across development, debugging, and delivery workflows in a professional engineering environment.",
    ],
    technologies: ["JavaScript", "React", "TypeScript", "HTML", "CSS"],
  },
  {
    company: "CrowdAnalytix",
    role: "Frontend Developer Intern",
    period: "Mar 2023 — Jun 2023",
    location: "India",
    type: "Internship",
    current: false,
    description:
      "Started my professional journey by gaining hands-on experience in frontend development and working with real-world application requirements.",
    highlights: [
      "Worked on frontend development tasks and user interface implementation.",
      "Built foundational experience with web technologies, debugging, and collaborative development.",
    ],
    technologies: ["JavaScript", "React", "HTML", "CSS"],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="relative py-14 sm:py-20">
      <div className="container-width">
        <div className="mb-16 max-w-2xl">
          <div className="eyebrow mb-5">
            <span className="eyebrow-dot" />
            CAREER JOURNEY
          </div>

          <h2 className="text-3xl font-semibold tracking-[-0.045em] text-[#f4f1ff] sm:text-5xl">
            Experience that
            <br />
            <span className="text-gradient">shapes how I build.</span>
          </h2>

          <p className="mt-5 max-w-xl text-sm leading-7 text-[#a4a3b5] sm:text-[15px]">
            From early-stage development to building production products,
            here's a look at the teams I've worked with and the problems
            I've helped solve.
          </p>
        </div>

        <div className="relative ml-2 border-l border-violet-300/15 sm:ml-3">
          {experiences.map((experience, index) => (
            <article
              key={experience.company}
              className="relative pb-14 pl-8 last:pb-0 sm:pl-12"
            >
              {/* Timeline marker */}
              <span
                className={`absolute -left-[7px] top-1 h-3.5 w-3.5 rounded-full border-2 ${
                  experience.current
                    ? "border-violet-300 bg-violet-400 shadow-[0_0_18px_rgba(167,139,250,0.7)]"
                    : "border-violet-300/40 bg-[#090a12]"
                }`}
              />

              <div className="glass-panel rounded-2xl p-5 transition duration-300 hover:border-violet-300/25 sm:p-7">
                <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-start">
                  <div>
                    <div className="mb-3 flex flex-wrap items-center gap-2">
                      <span className="text-[11px] font-medium uppercase tracking-[0.13em] text-violet-300">
                        {experience.type}
                      </span>
                      {experience.current && (
                        <span className="rounded-full border border-violet-300/20 bg-violet-400/10 px-2.5 py-1 text-[10px] font-medium text-violet-200">
                          Most recent role
                        </span>
                      )}
                    </div>

                    <h3 className="text-xl font-semibold tracking-tight text-[#f4f1ff] sm:text-2xl">
                      {experience.role}
                    </h3>

                    <p className="mt-1 text-sm font-medium text-violet-200">
                      {experience.company}
                    </p>
                  </div>

                  <div className="flex shrink-0 flex-col gap-2 text-[11px] text-[#9290a7] sm:items-end">
                    <span>{experience.period}</span>
                    <span className="flex items-center gap-1.5">
                      <MapPin size={12} />
                      {experience.location}
                    </span>
                  </div>
                </div>

                <p className="mt-6 max-w-3xl text-[13px] leading-7 text-[#aaa8bb] sm:text-sm">
                  {experience.description}
                </p>

                <div className="mt-6 space-y-3">
                  {experience.highlights.map((highlight) => (
                    <div
                      key={highlight}
                      className="flex items-start gap-3 text-[12px] leading-6 text-[#aaa8bb] sm:text-[13px]"
                    >
                      <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-violet-400" />
                      <span>{highlight}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-7 flex flex-wrap gap-2">
                  {experience.technologies.map((technology) => (
                    <span
                      key={technology}
                      className="rounded-lg border border-violet-300/10 bg-violet-400/[0.045] px-3 py-1.5 text-[10px] font-medium text-[#bcb5d5]"
                    >
                      {technology}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}