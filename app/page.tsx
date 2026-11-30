'use client';

import Hero from "./src/Hero";
import Navbar from "./src/Navbar";


const sections = [
  {
    id: "work",
    number: "01",
    title: "Selected Work",
    subtitle: "A closer look at products I've built.",
  },
  {
    id: "experience",
    number: "02",
    title: "Experience",
    subtitle: "The teams, products and problems I've worked on.",
  },
  {
    id: "stack",
    number: "03",
    title: "My Toolkit",
    subtitle: "Technologies I use to turn ideas into products.",
  },
  {
    id: "contact",
    number: "04",
    title: "Let's Connect",
    subtitle: "Have an interesting opportunity? Let's talk.",
  },
];

export default function Home() {
  return (
    <main className="site-shell">
      <Navbar />
      <Hero />

      {sections.map((section) => (
        <section
          key={section.id}
          id={section.id}
          className="container-width border-t border-white/[0.07] py-24"
        >
          <div className="eyebrow mb-5">
            <span className="eyebrow-dot" />
            {section.number} / {section.title}
          </div>

          <h2 className="text-3xl font-semibold tracking-tight sm:text-5xl">
            {section.subtitle}
          </h2>

          <p className="mt-5 text-sm text-[#69746b]">
            This section will be developed in the next iteration.
          </p>
        </section>
      ))}

      <footer className="container-width border-t border-white/[0.07] py-8">
        <div className="flex flex-col justify-between gap-3 text-xs text-[#69746b] sm:flex-row">
          <p>© {new Date().getFullYear()} Gaurav Sheoran. All rights reserved.</p>
          <p>Designed & built with Next.js.</p>
        </div>
      </footer>
    </main>
  );
}
