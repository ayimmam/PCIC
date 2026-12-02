import { ArrowLeft, ArrowUpRight, Github } from "lucide-react";
import { Link } from "react-router-dom";
import { hackathonProjects } from "@/lib/hackathonProjects";

const projectLink = "inline-flex items-center gap-2 rounded-full border border-white/30 px-4 py-2 text-sm font-bold text-white hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300";

export default function HackathonProjects() {
  return (
    <div className="min-h-screen bg-[#061534] text-white">
      <header className="border-b border-white/10">
        <nav className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 py-5" aria-label="Project navigation">
          <Link to="/" className="inline-flex items-center gap-2 text-sm font-bold text-cyan-300 hover:text-white">
            <ArrowLeft size={16} aria-hidden="true" /> Peak Craft home
          </Link>
          <Link to="/peak-projects" className="text-sm font-bold text-slate-200 hover:text-white">Peak Projects</Link>
        </nav>
      </header>
      <main className="mx-auto max-w-7xl px-5 py-12 sm:py-16">
        <p className="text-xs font-black uppercase tracking-[0.2em] text-cyan-300">Open Source for Africa · November 2026</p>
        <h1 className="mt-4 text-4xl font-black tracking-tight sm:text-6xl">Hackathon projects</h1>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-slate-200">Explore seven prototypes built by Hawassa University students. Browse the source code or try a demo where one is available.</p>
        <ul className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {hackathonProjects.map(({ name, award, description, repository, demo }) => (
            <li key={name} className="flex flex-col rounded-2xl border border-white/15 bg-[#0b234a] p-6">
              {award && <p className="mb-2 text-sm font-bold text-orange-300">{award}</p>}
              <h2 className="text-2xl font-black">{name}</h2>
              <p className="mb-6 mt-3 flex-1 leading-relaxed text-slate-200">{description}</p>
              <div className="flex flex-wrap gap-3">
                <a href={repository} className={projectLink} aria-label={`${name} source code`}><Github size={16} aria-hidden="true" /> Source code</a>
                {demo && <a href={demo.url} className={projectLink} aria-label={`${demo.label} for ${name}`}>{demo.label} <ArrowUpRight size={16} aria-hidden="true" /></a>}
              </div>
            </li>
          ))}
        </ul>
      </main>
    </div>
  );
}
