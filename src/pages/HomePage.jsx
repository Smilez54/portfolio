import React from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, 
  Terminal, 
  Layers, 
  ShieldCheck, 
  Cpu, 
  Code2, 
  ExternalLink, 
  CheckCircle2, 
  Server,
  Sparkles,
  Zap
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../components/Icons';
import { profileData } from '../data/profileData';
import { projectsData } from '../data/projectsData';
import ProjectCard from '../components/ProjectCard';

export default function HomePage() {
  const featuredProjects = projectsData.filter(p => p.featured);

  return (
    <div className="space-y-24 sm:space-y-32 pb-24">
      
      {/* 1. HERO SECTION */}
      <section className="relative pt-12 sm:pt-20 lg:pt-28">
        
        {/* Subtle background glow */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="max-w-4xl space-y-6">
            
            {/* Status Pill */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full text-xs font-mono font-medium bg-cyan-950/40 border border-cyan-800/50 text-cyan-300">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping"></span>
              <span>Full-Stack Software Engineer • 5+ Years Experience</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-white tracking-tight leading-[1.1]">
              Turning complex business needs into <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-indigo-400">production software</span>.
            </h1>

            {/* Introduction paragraph */}
            <p className="text-lg sm:text-xl text-slate-300 leading-relaxed font-normal max-w-3xl">
              Hello, I'm <strong className="text-white font-semibold">Michael Damilare</strong>. I build and maintain reliable web applications, client portals, and cloud platforms using <span className="text-cyan-300">React</span>, <span className="text-sky-300">Python / Django</span>, and <span className="text-indigo-300">WordPress</span>. Having worked remotely since 2020—including contracts with UK agencies—I deliver clean architectures from requirements through cloud deployment.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-4">
              <Link
                to="/projects"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-slate-950 bg-gradient-to-r from-cyan-400 to-sky-400 hover:from-cyan-300 hover:to-sky-300 transition-all duration-200 shadow-lg shadow-cyan-500/25"
              >
                <span>Explore 15 Verified Projects</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-slate-200 bg-slate-900 hover:bg-slate-800 border border-slate-700/80 hover:border-slate-600 transition-all duration-200"
              >
                <span>Schedule a Technical Conversation</span>
              </Link>
            </div>

            {/* Verification & Socials */}
            <div className="pt-6 flex flex-wrap items-center gap-6 text-xs text-slate-400 font-mono">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>B.Sc. Computer Science, OAU</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                <span>Meta Certified Frontend Developer</span>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href={profileData.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors flex items-center gap-1.5 text-slate-300 underline underline-offset-4"
                >
                  <GithubIcon className="w-3.5 h-3.5" />
                  github.com/{profileData.githubUsername}
                </a>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 2. STATS & ARCHITECTURAL HIGHLIGHTS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          {profileData.stats.map((stat, idx) => (
            <div
              key={idx}
              className="p-5 sm:p-6 rounded-2xl bg-slate-900/40 border border-slate-800/80 backdrop-blur-sm"
            >
              <div className="text-3xl sm:text-4xl font-extrabold text-cyan-400 font-mono mb-1">
                {stat.value}
              </div>
              <div className="text-xs sm:text-sm text-slate-400 font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. FEATURED CASE STUDIES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <span className="text-xs font-mono font-medium text-cyan-400 tracking-wider uppercase block mb-1">
              Case Study Spotlight
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold text-white tracking-tight">
              Featured Engineering Projects
            </h2>
            <p className="text-sm text-slate-400 mt-2 max-w-xl">
              Deep architectural audits of actual production software, demonstrating problem diagnosis, technical solutions, and verified outcomes.
            </p>
          </div>
          <Link
            to="/projects"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-cyan-400 hover:text-cyan-300 transition-colors"
          >
            <span>View all 15 projects</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Featured Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
          {featuredProjects.slice(0, 4).map((project) => (
            <ProjectCard key={project.id} project={project} featured={true} />
          ))}
        </div>
      </section>

      {/* 4. ENGINEERING PHILOSOPHY & CAPABILITIES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-gradient-to-b from-slate-900/80 to-slate-950/80 border border-slate-800 p-8 sm:p-12 lg:p-16">
          <div className="max-w-2xl mb-12">
            <span className="text-xs font-mono font-medium text-cyan-400 tracking-wider uppercase block mb-1">
              Core Technical Competence
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold text-white tracking-tight">
              How I approach software engineering
            </h2>
            <p className="text-slate-400 text-sm sm:text-base mt-2">
              Writing code is only one step. Delivering sustainable value requires disciplined requirement decomposition, defensive architecture, and rigorous testing.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Card 1 */}
            <div className="space-y-3 p-6 rounded-2xl bg-slate-900/50 border border-slate-800/60">
              <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400">
                <Code2 className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-white">Frontend Architecture</h3>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                Specialized in React, Next.js, and TypeScript. I architect modular state structures, reusable design systems, and responsive interfaces with strict adherence to accessibility (a11y) and Core Web Vitals.
              </p>
            </div>

            {/* Card 2 */}
            <div className="space-y-3 p-6 rounded-2xl bg-slate-900/50 border border-slate-800/60">
              <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400">
                <Server className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-white">Backend & API Engineering</h3>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                Proficient in Python, Django, Django REST Framework, and PHP. I design robust relational database schemas, secure token authentication, rate limiting, and third-party API integrations.
              </p>
            </div>

            {/* Card 3 */}
            <div className="space-y-3 p-6 rounded-2xl bg-slate-900/50 border border-slate-800/60">
              <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-white">Cloud, Security & DevOps</h3>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                Hands-on deployment experience across Cloudflare (Pages, WAF, DNS), AWS (EC2, S3, RDS), and Linux servers. Familiar with OWASP guidelines, SQLi/XSS prevention, and automated CI/CD pipelines.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* 5. CALL TO ACTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-gradient-to-r from-cyan-950/40 via-blue-950/30 to-indigo-950/40 border border-cyan-800/40 p-8 sm:p-12 lg:p-16 text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono text-cyan-300 bg-cyan-500/10 border border-cyan-500/20">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Ready for Remote Roles & Technical Contracts</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight max-w-2xl mx-auto">
            Let's build something exceptional together.
          </h2>

          <p className="text-slate-300 text-sm sm:text-base max-w-xl mx-auto">
            Whether you are recruiting a Full-Stack Engineer, seeking a React specialist, or planning an enterprise web overhaul, I bring proven delivery experience.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <Link
              to="/contact"
              className="px-6 py-3.5 rounded-xl font-semibold text-slate-950 bg-cyan-400 hover:bg-cyan-300 transition-colors shadow-lg shadow-cyan-500/20"
            >
              Contact Michael Directly
            </Link>
            <a
              href={profileData.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3.5 rounded-xl font-semibold text-slate-200 bg-slate-900 hover:bg-slate-800 border border-slate-700 transition-colors"
            >
              Connect on LinkedIn
            </a>
          </div>
        </div>
      </section>

    </div>
  );
}
