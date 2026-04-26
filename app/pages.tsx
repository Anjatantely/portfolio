import { SITE, EXPERTISE, PROJECTS } from "@/constants";
import { ArrowUpRight, Code2, Beaker, Globe, Shield } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#030712] text-slate-300 selection:bg-indigo-500/30 selection:text-indigo-200">
  {/* Background Effects - Des lumières diffuses pour la profondeur */}
  <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
    <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] rounded-full bg-indigo-900/20 blur-[120px]" />
    <div className="absolute top-[20%] -right-[10%] w-[30%] h-[30%] rounded-full bg-blue-900/10 blur-[100px]" />
    <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] brightness-100" />
  </div>

  <div className="max-w-6xl mx-auto px-6 md:px-24 py-16">
        
        {/* HERO SECTION - Corrigée pour le Dark Mode */}
<section className="mt-20 mb-40 relative">
  {/* On enlève le blob indigo-100 (trop clair) pour un indigo-600 très flou */}
  <div className="absolute -top-20 -left-10 w-64 h-64 bg-indigo-600 rounded-full mix-blend-screen filter blur-[120px] opacity-20"></div>
  
  <div className="relative">
    <div className="flex items-center gap-2 mb-6">
      <span className="h-[1px] w-12 bg-indigo-500"></span>
      <span className="text-indigo-400 font-mono text-sm font-semibold tracking-widest uppercase">{SITE.location}</span>
    </div>
    
    {/* Changement de text-slate-950 à text-white */}
    <h1 className="text-7xl md:text-8xl font-black tracking-tighter mb-8 text-white leading-[0.9]">
      {SITE.name.split(' ')[0]}<br/>
      <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-violet-400">
        {SITE.name.split(' ')[1]}
      </span>
    </h1>
    
    {/* Changement de text-slate-600 à text-slate-400 */}
    <p className="text-2xl text-slate-400 max-w-3xl leading-relaxed font-light italic border-l-4 border-indigo-500/50 pl-6 py-2">
      "{SITE.tagline}"
    </p>
  </div>
</section>

        {/* EXPERTISE SECTION */}
<section id="skills" className="mb-40">
  <div className="flex items-center gap-4 mb-16">
    <div className="h-px w-8 bg-indigo-500"></div>
    <h2 className="text-sm uppercase tracking-[0.3em] font-bold text-indigo-400">Expertise</h2>
  </div>

  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
    {EXPERTISE.map((group) => (
      <div key={group.category} 
           className="p-6 rounded-2xl border border-white/5 bg-white/[0.02] backdrop-blur-sm hover:bg-white/[0.05] hover:border-white/10 transition-all duration-500 group">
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

        {/* PROJECTS SECTION */}
<section id="projects" className="mb-40">
  <div className="flex items-center gap-4 mb-16">
    <div className="h-px w-8 bg-indigo-500"></div>
    <h2 className="text-sm uppercase tracking-[0.3em] font-bold text-indigo-400">Selected Projects</h2>
  </div>

  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
    {PROJECTS.map((project) => (
      <div key={project.title} className="group relative p-8 rounded-3xl border border-white/5 bg-gradient-to-b from-white/[0.05] to-transparent hover:border-indigo-500/50 transition-all duration-500">
        <div className="flex justify-between items-start mb-8">
          <div className="p-3 rounded-xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
             <Code2 size={24} />
          </div>
          <ArrowUpRight className="text-slate-600 group-hover:text-indigo-400 transition-all group-hover:translate-x-1 group-hover:-translate-y-1" />
        </div>
        
        <h3 className="text-2xl font-bold text-white mb-4 tracking-tight">
          {project.title}
        </h3>
        <p className="text-slate-400 text-sm leading-relaxed mb-8 h-20 overflow-hidden line-clamp-3">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-2">
          {project.tags.map(tag => (
            <span key={tag} className="text-[10px] font-mono font-bold px-2.5 py-1 rounded-md bg-white/5 text-slate-500 border border-white/5 group-hover:border-indigo-500/30 group-hover:text-indigo-300 transition-colors">
              {tag}
            </span>
          ))}
        </div>
      </div>
    ))}
  </div>
</section>
      </div>
    </main>
  );
}