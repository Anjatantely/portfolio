"use client";

import { SITE, EXPERTISE, PROJECTS } from "@/constants";
import { ArrowUpRight, Code2, Download } from "lucide-react";
import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0a0a0a] text-slate-300 selection:bg-indigo-500/30 selection:text-indigo-200 overflow-x-hidden">

      {/* ── Background geometric shapes (like the image) ── */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
        {/* Top-left dark polygon */}
        <div
          className="absolute -top-10 -left-10 w-[420px] h-[420px] opacity-40"
          style={{
            background: "linear-gradient(135deg, #1a1a2e 0%, #0f0f1a 100%)",
            clipPath: "polygon(0 0, 70% 0, 100% 30%, 100% 100%, 0 100%)",
          }}
        />
        {/* Bottom-right dark polygon */}
        <div
          className="absolute -bottom-10 -right-10 w-[380px] h-[380px] opacity-30"
          style={{
            background: "linear-gradient(315deg, #1a1a2e 0%, #0f0f1a 100%)",
            clipPath: "polygon(30% 0, 100% 0, 100% 100%, 0 100%, 0 70%)",
          }}
        />
        {/* Subtle indigo glow top-left */}
        <div className="absolute top-[10%] left-[5%] w-[500px] h-[500px] rounded-full bg-indigo-900/15 blur-[140px]" />
        {/* Subtle violet glow right */}
        <div className="absolute top-[30%] right-[10%] w-[350px] h-[350px] rounded-full bg-violet-900/10 blur-[120px]" />
        {/* Grain overlay */}
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.025]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-16 lg:px-24">

        {/* ══════════════════════════════════════════
            HERO SECTION — Two-column layout
        ══════════════════════════════════════════ */}
        <section className="relative min-h-[calc(100vh-80px)] flex items-center pt-8 pb-20">

          {/* LEFT COLUMN */}
          <div className="flex-1 flex flex-col justify-center z-10 max-w-2xl">

            {/* Hi I am */}
            <div className="flex items-center gap-3 mb-3 animate-[fadeInUp_0.6s_ease_forwards]">
              <span className="h-[1px] w-8 bg-indigo-500/60" />
              <span className="text-slate-400 font-mono text-sm tracking-widest">Hi I am</span>
            </div>

            {/* Name */}
            <h1
              className="text-5xl md:text-6xl lg:text-7xl font-black tracking-tight mb-3 text-white leading-[1.05]"
              style={{ animation: "fadeInUp 0.7s ease 0.1s both" }}
            >
              {SITE.name}
            </h1>

            {/* Role — big indigo gradient like the orange in the reference */}
            <h2
              className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight mb-8 leading-[1.05]"
              style={{ animation: "fadeInUp 0.7s ease 0.2s both" }}
            >
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-violet-400 to-indigo-300">
                {SITE.role ?? "Full-Stack Developer"}
              </span>
            </h2>

            {/* Tagline */}
            <p
              className="text-slate-400 text-base md:text-lg leading-relaxed max-w-lg mb-10 font-light"
              style={{ animation: "fadeInUp 0.7s ease 0.3s both" }}
            >
              {SITE.tagline}
            </p>

            {/* Social icons row */}
            <div
              className="flex items-center gap-4 mb-12"
              style={{ animation: "fadeInUp 0.7s ease 0.4s both" }}
            >
              {[
                {
                  href: "#", label: "GitHub",
                  svg: <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4"><path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/></svg>
                },
                {
                  href: "#", label: "LinkedIn",
                  svg: <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
                },
                {
                  href: "#", label: "X / Twitter",
                  svg: <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.73-8.835L1.254 2.25H8.08l4.253 5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
                },
                {
                  href: "#", label: "Globe",
                  svg: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z"/></svg>
                },
              ].map(({ svg, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-10 h-10 rounded-lg border border-white/10 bg-white/[0.03] flex items-center justify-center text-slate-500 hover:text-indigo-400 hover:border-indigo-500/50 hover:bg-indigo-500/10 transition-all duration-300"
                >
                  {svg}
                </a>
              ))}
            </div>

            {/* CTA Buttons */}
            <div
              className="flex items-center gap-4 flex-wrap"
              style={{ animation: "fadeInUp 0.7s ease 0.5s both" }}
            >
              <a
                href="#projects"
                className="px-7 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-bold uppercase tracking-wider transition-all duration-300 hover:shadow-[0_0_30px_rgba(99,102,241,0.4)] flex items-center gap-2"
              >
                View Work
                <ArrowUpRight size={14} />
              </a>
              <a
                href="#"
                className="px-7 py-3 rounded-xl border border-white/10 bg-white/[0.03] hover:border-indigo-500/40 hover:bg-indigo-500/10 text-slate-300 hover:text-white text-sm font-bold uppercase tracking-wider transition-all duration-300 flex items-center gap-2"
              >
                <Download size={14} />
                Download CV
              </a>
            </div>
          </div>

          {/* RIGHT COLUMN — Photo container like in the image */}
          <div
            className="hidden lg:flex flex-1 items-center justify-center relative ml-10"
            style={{ animation: "fadeIn 1s ease 0.3s both" }}
          >
            {/* Dark circular backdrop (like the image) */}
            <div className="relative w-[420px] h-[480px]">

              {/* Dark ellipse / oval backdrop */}
              <div
                className="absolute inset-0 rounded-[50%] bg-gradient-to-b from-[#1a1a2e] to-[#0d0d1a]"
                style={{ transform: "scaleX(0.85)" }}
              />

              {/* Indigo ring glow */}
              <div
                className="absolute inset-[-2px] rounded-[50%] opacity-30"
                style={{
                  background: "conic-gradient(from 180deg, #6366f1, #8b5cf6, #6366f1, transparent, transparent)",
                  transform: "scaleX(0.85)",
                  filter: "blur(8px)",
                }}
              />

              {/* Floating badge — years of experience */}
              <div className="absolute top-8 -right-4 z-10 px-4 py-2 rounded-xl bg-[#111]/90 border border-white/10 backdrop-blur-sm shadow-xl">
                <p className="text-xs text-slate-500 uppercase tracking-widest font-mono">Experience</p>
                <p className="text-2xl font-black text-white">5+<span className="text-indigo-400 text-sm font-bold ml-1">yrs</span></p>
              </div>

              {/* Floating badge — projects */}
              <div className="absolute bottom-16 -left-6 z-10 px-4 py-2 rounded-xl bg-[#111]/90 border border-white/10 backdrop-blur-sm shadow-xl">
                <p className="text-xs text-slate-500 uppercase tracking-widest font-mono">Projects</p>
                <p className="text-2xl font-black text-white">42+<span className="text-violet-400 text-sm font-bold ml-1">done</span></p>
              </div>

              {/* 
                REPLACE THIS with your <Image> component once you have a photo:*/}
                <Image src="/profils.png" alt={SITE.name} fill className="object-cover object-top" />
              
              
              {/* <div className="absolute inset-0 flex items-end justify-center overflow-hidden rounded-[50%]" style={{ transform: "scaleX(0.85)" }}>
                <div className="w-full h-[90%] bg-gradient-to-t from-[#1a1a2e]/80 to-transparent absolute bottom-0 z-[1]" />
                <div className="w-48 h-full bg-gradient-to-b from-slate-600/20 to-slate-800/40 rounded-full relative">
                   */}
                  {/* Placeholder silhouette */}
                  {/* <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-32 h-64 bg-gradient-to-b from-slate-500/30 to-slate-700/50 rounded-t-full" />
                  <div className="absolute bottom-48 left-1/2 -translate-x-1/2 w-20 h-20 bg-slate-500/30 rounded-full" /> */}
                
                {/* </div>
              </div> */}
            </div>

            {/* Decorative floating dots */}
            <div className="absolute top-10 left-0 grid grid-cols-4 gap-3 opacity-20">
              {Array.from({ length: 16 }).map((_, i) => (
                <div key={i} className="w-1 h-1 rounded-full bg-indigo-400" />
              ))}
            </div>
            <div className="absolute bottom-10 right-0 grid grid-cols-4 gap-3 opacity-20">
              {Array.from({ length: 16 }).map((_, i) => (
                <div key={i} className="w-1 h-1 rounded-full bg-violet-400" />
              ))}
            </div>
          </div>

          {/* Scroll hint */}
          <div className="absolute bottom-8 left-0 flex items-center gap-3 opacity-40">
            <div className="w-px h-12 bg-gradient-to-b from-transparent to-indigo-500 animate-pulse" />
            <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-slate-500 -rotate-90 origin-left translate-y-6">Scroll</span>
          </div>
        </section>

        {/* ══════════════════════════════════════════
            EXPERTISE SECTION
        ══════════════════════════════════════════ */}
        <section id="skills" className="mb-40">
          <div className="flex items-center gap-4 mb-16">
            <div className="h-px w-8 bg-indigo-500" />
            <h2 className="text-sm uppercase tracking-[0.3em] font-bold text-indigo-400">Expertise</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {EXPERTISE.map((group) => (
              <div
                key={group.category}
                className="p-6 rounded-2xl border border-white/5 bg-white/[0.02] backdrop-blur-sm hover:bg-white/[0.05] hover:border-indigo-500/20 transition-all duration-500 group"
              >
                <h3 className="text-xs font-bold text-indigo-300 uppercase tracking-widest mb-6 opacity-70">
                  {group.category}
                </h3>
                <ul className="space-y-4">
                  {group.items.map((item) => (
                    <li key={item} className="flex items-center gap-3 text-slate-400 group-hover:text-slate-200 transition-colors">
                      <div className="h-1.5 w-1.5 rounded-full bg-indigo-500/50" />
                      <span className="text-sm font-medium tracking-wide">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* ══════════════════════════════════════════
            PROJECTS SECTION
        ══════════════════════════════════════════ */}
        <section id="projects" className="mb-40">
          <div className="flex items-center gap-4 mb-16">
            <div className="h-px w-8 bg-indigo-500" />
            <h2 className="text-sm uppercase tracking-[0.3em] font-bold text-indigo-400">Selected Projects</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {PROJECTS.map((project) => (
              <div
                key={project.title}
                className="group relative p-8 rounded-3xl border border-white/5 bg-gradient-to-b from-white/[0.05] to-transparent hover:border-indigo-500/50 transition-all duration-500 cursor-pointer"
              >
                <div className="flex justify-between items-start mb-8">
                  <div className="p-3 rounded-xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                    <Code2 size={24} />
                  </div>
                  <ArrowUpRight className="text-slate-600 group-hover:text-indigo-400 transition-all group-hover:translate-x-1 group-hover:-translate-y-1" />
                </div>

                <h3 className="text-2xl font-bold text-white mb-4 tracking-tight">{project.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-8 h-20 overflow-hidden line-clamp-3">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[10px] font-mono font-bold px-2.5 py-1 rounded-md bg-white/5 text-slate-500 border border-white/5 group-hover:border-indigo-500/30 group-hover:text-indigo-300 transition-colors"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

      </div>

      {/* ── Keyframe animations ── */}
      <style jsx global>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(24px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to   { opacity: 1; }
        }
      `}</style>
    </main>
  );
}