import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { 
  ArrowLeft, 
  ArrowRight, 
  ExternalLink, 
  CheckCircle2, 
  AlertCircle, 
  Wrench, 
  Code2, 
  Server, 
  Sparkles, 
  UserCheck, 
  Users,
  Compass,
  Layers,
  ChevronRight,
  ShieldCheck
} from 'lucide-react';
import { projectsData } from '../data/projectsData';

export default function CaseStudyPage() {
  const { slug } = useParams();
  
  const currentIndex = projectsData.findIndex(p => p.slug === slug);
  const project = projectsData[currentIndex];

  if (!project) {
    return <Navigate to="/projects" replace />;
  }

  const prevProject = currentIndex > 0 ? projectsData[currentIndex - 1] : projectsData[projectsData.length - 1];
  const nextProject = currentIndex < projectsData.length - 1 ? projectsData[currentIndex + 1] : projectsData[0];

  const isIndividual = project.collaborationStatus === 'individual';

  return (
    <article className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-16">
      
      {/* 1. TOP BREADCRUMB & BACK LINK */}
      <div className="flex items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-slate-400 hover:text-cyan-400 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to All 15 Projects</span>
        </Link>

        <div className="flex items-center gap-2">
          {isIndividual ? (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              <UserCheck className="w-3.5 h-3.5" />
              Individually Developed
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-indigo-500/10 text-indigo-300 border border-indigo-500/20">
              <Users className="w-3.5 h-3.5" />
              Collaborative Project
            </span>
          )}
        </div>
      </div>

      {/* 2. CASE STUDY HEADER */}
      <header className="space-y-6">
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-cyan-400">
            <span>{project.category}</span>
            <span>•</span>
            <span>Verified Production Case Study</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight">
            {project.name}
          </h1>

          <p className="text-lg sm:text-xl text-slate-300 leading-relaxed max-w-3xl">
            {project.summary}
          </p>
        </div>

        {/* Quick Meta Card */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-5 rounded-2xl bg-slate-900/60 border border-slate-800 text-xs sm:text-sm">
          <div>
            <span className="block text-slate-500 text-xs font-mono uppercase">Development Role</span>
            <span className="font-semibold text-slate-200 mt-0.5 block">{project.role}</span>
          </div>
          <div>
            <span className="block text-slate-500 text-xs font-mono uppercase">Industry</span>
            <span className="font-semibold text-slate-200 mt-0.5 block">{project.category}</span>
          </div>
          <div>
            <span className="block text-slate-500 text-xs font-mono uppercase">Live Production URL</span>
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-cyan-400 hover:text-cyan-300 transition-colors mt-0.5 inline-flex items-center gap-1"
            >
              <span className="truncate max-w-[200px]">{project.url.replace('https://', '')}</span>
              <ExternalLink className="w-3.5 h-3.5 shrink-0" />
            </a>
          </div>
        </div>

        {/* Action Button */}
        <div className="pt-2">
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-slate-950 bg-cyan-400 hover:bg-cyan-300 transition-colors shadow-md shadow-cyan-500/20"
          >
            <span>Visit Live Website</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </header>

      {/* 3. CASE STUDY BODY: 11 REQUIRED SECTIONS */}
      <div className="space-y-14 border-t border-slate-800/80 pt-12">
        
        {/* Section 1: Project Overview */}
        <section className="space-y-4">
          <div className="flex items-center gap-2 text-cyan-400 font-mono text-xs uppercase tracking-wider">
            <Compass className="w-4 h-4" />
            <span>1. Project Overview</span>
          </div>
          <h2 className="text-2xl font-bold text-white tracking-tight">Executive Summary & Context</h2>
          <p className="text-slate-300 text-base leading-relaxed">
            {project.overview}
          </p>
        </section>

        {/* Section 2: Objectives */}
        <section className="space-y-4">
          <div className="flex items-center gap-2 text-cyan-400 font-mono text-xs uppercase tracking-wider">
            <CheckCircle2 className="w-4 h-4" />
            <span>2. Project Objectives</span>
          </div>
          <h2 className="text-2xl font-bold text-white tracking-tight">Business & Engineering Goals</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            {project.objectives.map((obj, i) => (
              <div key={i} className="p-4 rounded-xl bg-slate-900/40 border border-slate-800/80 flex items-start gap-3">
                <span className="w-6 h-6 rounded-lg bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 text-xs font-mono font-bold shrink-0 mt-0.5">
                  {i + 1}
                </span>
                <span className="text-sm text-slate-300">{obj}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Section 3: The Problem */}
        <section className="space-y-4">
          <div className="flex items-center gap-2 text-amber-400 font-mono text-xs uppercase tracking-wider">
            <AlertCircle className="w-4 h-4" />
            <span>3. The Problem</span>
          </div>
          <h2 className="text-2xl font-bold text-white tracking-tight">Challenge Diagnosis & Requirements</h2>
          <div className="p-5 rounded-2xl bg-amber-500/5 border border-amber-500/20 text-slate-300 text-base leading-relaxed">
            {project.problem}
          </div>
        </section>

        {/* Section 4: Approach & Workflow */}
        <section className="space-y-4">
          <div className="flex items-center gap-2 text-cyan-400 font-mono text-xs uppercase tracking-wider">
            <Layers className="w-4 h-4" />
            <span>4. Engineering Approach & Workflow</span>
          </div>
          <h2 className="text-2xl font-bold text-white tracking-tight">Architecture & Delivery Process</h2>
          <div className="space-y-3 pt-2">
            {project.workflow.map((step, idx) => (
              <div key={idx} className="flex items-start gap-3.5 p-3.5 rounded-xl bg-slate-900/30 border border-slate-800">
                <span className="w-7 h-7 rounded-lg bg-slate-800 text-cyan-400 flex items-center justify-center text-xs font-mono font-bold shrink-0">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <p className="text-sm text-slate-300 pt-0.5">{step}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Section 5 & 6: Challenges & Solutions */}
        <section className="space-y-6">
          <div className="flex items-center gap-2 text-cyan-400 font-mono text-xs uppercase tracking-wider">
            <Wrench className="w-4 h-4" />
            <span>5 & 6. Challenges Encountered & Technical Solutions</span>
          </div>
          <h2 className="text-2xl font-bold text-white tracking-tight">Technical Hurdles & Concrete Fixes</h2>
          
          <div className="space-y-4">
            {project.challenges.map((c, idx) => (
              <div key={idx} className="p-6 rounded-2xl bg-slate-900/50 border border-slate-800 space-y-4">
                <div className="space-y-1">
                  <span className="text-xs font-mono font-semibold text-rose-400 uppercase tracking-wider">
                    Challenge {idx + 1}
                  </span>
                  <p className="text-sm sm:text-base font-semibold text-slate-200">
                    {c.challenge}
                  </p>
                </div>
                <div className="space-y-1 border-t border-slate-800 pt-3">
                  <span className="text-xs font-mono font-semibold text-emerald-400 uppercase tracking-wider">
                    Solution Implemented
                  </span>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    {c.solution}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Section 7: Tech Stack */}
        <section className="space-y-4">
          <div className="flex items-center gap-2 text-cyan-400 font-mono text-xs uppercase tracking-wider">
            <Code2 className="w-4 h-4" />
            <span>7. Verified Technologies & Tools</span>
          </div>
          <h2 className="text-2xl font-bold text-white tracking-tight">Technology Stack Audit</h2>
          <p className="text-xs text-slate-400 font-mono">
            Directly inspected and confirmed via live HTTP headers, asset bundle analysis, and CV history.
          </p>
          <div className="flex flex-wrap gap-2 pt-2">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="px-3.5 py-1.5 rounded-lg bg-slate-900 border border-slate-700/80 text-sm font-mono text-cyan-300 font-medium"
              >
                {tech}
              </span>
            ))}
          </div>
        </section>

        {/* Section 8: Key Features */}
        <section className="space-y-4">
          <div className="flex items-center gap-2 text-cyan-400 font-mono text-xs uppercase tracking-wider">
            <Sparkles className="w-4 h-4" />
            <span>8. Key Features</span>
          </div>
          <h2 className="text-2xl font-bold text-white tracking-tight">Main Functionality & User Value</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
            {project.features.map((feat, idx) => (
              <div key={idx} className="p-5 rounded-2xl bg-slate-900/40 border border-slate-800 space-y-1.5">
                <h3 className="font-bold text-white text-base">{feat.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{feat.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Section 9: Results & Outcomes */}
        <section className="space-y-4">
          <div className="flex items-center gap-2 text-emerald-400 font-mono text-xs uppercase tracking-wider">
            <ShieldCheck className="w-4 h-4" />
            <span>9. Results & Demonstrable Outcomes</span>
          </div>
          <h2 className="text-2xl font-bold text-white tracking-tight">Business & Engineering Value Delivered</h2>
          <div className="p-6 rounded-2xl bg-slate-900/50 border border-slate-800 space-y-3">
            <p className="text-xs text-slate-400 font-mono mb-2">
              Qualitative, evidence-backed achievements (zero fabricated metrics):
            </p>
            {project.results.map((res, idx) => (
              <div key={idx} className="flex items-start gap-3 text-sm text-slate-300">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>{res}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Section 10: Lessons & Engineering Insights */}
        <section className="space-y-4">
          <div className="flex items-center gap-2 text-cyan-400 font-mono text-xs uppercase tracking-wider">
            <Server className="w-4 h-4" />
            <span>10. Lessons & Engineering Insights</span>
          </div>
          <h2 className="text-2xl font-bold text-white tracking-tight">Professional Takeaways</h2>
          <div className="p-6 rounded-2xl bg-gradient-to-r from-slate-900 to-slate-950 border border-slate-800 text-slate-300 text-base leading-relaxed">
            {project.lessons}
          </div>
        </section>

        {/* Section 11: Live Project Banner */}
        <section className="p-8 rounded-3xl bg-cyan-950/20 border border-cyan-800/40 text-center space-y-4">
          <span className="text-xs font-mono uppercase tracking-wider text-cyan-400 block">
            11. Live Project Access
          </span>
          <h3 className="text-2xl sm:text-3xl font-bold text-white">
            Inspect the live website for yourself
          </h3>
          <p className="text-sm text-slate-300 max-w-xl mx-auto">
            Experience the navigation, responsive behavior, and implementation decisions directly on the production domain.
          </p>
          <div className="pt-2">
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-slate-950 bg-cyan-400 hover:bg-cyan-300 transition-colors shadow-lg shadow-cyan-500/20"
            >
              <span>Visit {project.name}</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </section>

      </div>

      {/* 4. PREV / NEXT NAVIGATION PAGINATION */}
      <nav className="border-t border-slate-800 pt-8 flex items-center justify-between gap-4">
        <Link
          to={`/projects/${prevProject.slug}`}
          className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 hover:border-slate-700 transition-all text-left group max-w-[45%]"
        >
          <span className="flex items-center gap-1 text-xs text-slate-500 font-mono mb-1">
            <ArrowLeft className="w-3 h-3 group-hover:-translate-x-1 transition-transform" />
            Previous Project
          </span>
          <span className="text-sm sm:text-base font-bold text-slate-200 group-hover:text-cyan-300 transition-colors block truncate">
            {prevProject.name}
          </span>
        </Link>

        <Link
          to={`/projects/${nextProject.slug}`}
          className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 hover:border-slate-700 transition-all text-right group max-w-[45%]"
        >
          <span className="flex items-center justify-end gap-1 text-xs text-slate-500 font-mono mb-1">
            Next Project
            <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
          </span>
          <span className="text-sm sm:text-base font-bold text-slate-200 group-hover:text-cyan-300 transition-colors block truncate">
            {nextProject.name}
          </span>
        </Link>
      </nav>

    </article>
  );
}
