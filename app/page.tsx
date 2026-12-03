import Contact from "./src/Contact";
import Experience from "./src/Experience";
import Hero from "./src/Hero";
import Navbar from "./src/Navbar";
import SelectedWork from "./src/SelectedWork";
import TechStack from "./src/TechStack";


const sections = [
  {
    id: "experience",
    number: "02",
    title: "Experience",
    subtitle: "The teams, products and problems I've worked on.",
    description:
      "A journey through the products and teams I've contributed to.",
  },
  {
    id: "stack",
    number: "03",
    title: "My Toolkit",
    subtitle: "Technologies I use to turn ideas into products.",
    description: "The tools and technologies behind my work.",
  },
  {
    id: "contact",
    number: "04",
    title: "Let's Connect",
    subtitle: "Have an interesting opportunity? Let's talk.",
    description:
      "I'm always interested in meaningful products and great teams.",
  },
];

export default function Home() {
  return (
    <main className="site-shell">
      <Navbar />
      <Hero />
      <Experience />
      <SelectedWork />
      <TechStack />
      <Contact />

      {/* {sections.map((section) => (
        <section
          key={section.id}
          id={section.id}
          className="container-width section-divider border-t py-24 sm:py-32"
        >
          <div className="eyebrow mb-6">
            <span className="eyebrow-dot" />
            {section.number} / {section.title}
          </div>

          <h2 className="max-w-3xl text-3xl font-semibold tracking-tight text-[#f4f1ff] sm:text-5xl">
            {section.subtitle}
          </h2>

          <p className="mt-5 text-sm text-[#9290a7]">
            {section.description}
          </p>

          <div className="mt-10 h-px w-24 bg-gradient-to-r from-violet-400/60 to-transparent" />
        </section>
      ))}

      <footer className="container-width section-divider border-t py-8">
        <div className="flex flex-col justify-between gap-3 text-xs text-[#77758d] sm:flex-row">
          <p>© 2026 Gaurav Sheoran. All rights reserved.</p>
          <p>
            Designed & built with{" "}
            <span className="text-violet-300">Next.js</span>.
          </p>
        </div>
      </footer> */}
    </main>
  );
}
