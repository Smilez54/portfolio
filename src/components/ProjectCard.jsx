import React from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink, ArrowRight, UserCheck, Users, Sparkles, CheckCircle2 } from 'lucide-react';

export default function ProjectCard({ project, featured = false }) {
  const isIndividual = project.collaborationStatus === 'individual';

  return (
    <div
      className={`group relative rounded-2xl bg-gradient-to-b from-slate-900/90 to-slate-950/90 border border-slate-800/80 hover:border-cyan-500/40 transition-all duration-300 flex flex-col justify-between overflow-hidden shadow-lg hover:shadow-cyan-950/20 ${
        featured ? 'p-6 sm:p-8' : 'p-6'
      }`}
    >
      {/* Decorative top accent glow */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-cyan-500/30 group-hover:via-cyan-400 to-transparent transition-all duration-500 opacity-60 group-hover:opacity-100"></div>

      <div>
        {/* Top Badges */}
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <span className="text-xs font-mono font-medium px-2.5 py-1 rounded-md bg-slate-800/80 text-cyan-300 border border-slate-700/60">
            {project.category}
          </span>

          {isIndividual ? (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              <UserCheck className="w-3 h-3" />
              Independently Developed
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-indigo-500/10 text-indigo-300 border border-indigo-500/20">
              <Users className="w-3 h-3" />
              Collaborative Project
            </span>
          )}
        </div>

        {/* Project Title & Live Link */}
        <div className="flex items-start justify-between gap-3 mb-2">
          <h3 className="text-xl sm:text-2xl font-bold text-white group-hover:text-cyan-300 transition-colors">
            <Link to={`/projects/${project.slug}`}>
              {project.name}
            </Link>
          </h3>
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            title="Visit live website"
            aria-label={`Visit live website of ${project.name}`}
            className="p-1.5 text-slate-400 hover:text-white bg-slate-800/60 hover:bg-slate-800 rounded-lg border border-slate-700/60 transition-all shrink-0"
          >
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>

        {/* Role subtitle */}
        <p className="text-xs text-slate-400 font-mono mb-3">
          Role: <span className="text-slate-300">{project.role}</span>
        </p>

        {/* Summary Description */}
        <p className="text-sm text-slate-300 leading-relaxed mb-6">
          {project.summary}
        </p>

        {/* Key Features Bullet points if featured */}
        {featured && project.features && (
          <div className="mb-6 space-y-2 border-t border-slate-800/60 pt-4">
            <span className="text-[11px] uppercase tracking-wider font-mono text-slate-400 block mb-2">
              Key Technical Deliverables:
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-300">
              {project.features.slice(0, 4).map((f, idx) => (
                <div key={idx} className="flex items-start gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                  <span className="line-clamp-1">{f.title}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Footer Area: Tech Tags & CTA */}
      <div className="pt-4 border-t border-slate-800/60 space-y-4">
        {/* Tech Stack Pills */}
        <div className="flex flex-wrap gap-1.5">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="text-[11px] font-mono px-2 py-0.5 rounded bg-slate-800/50 text-slate-400 border border-slate-800"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Bottom Actions */}
        <div className="flex items-center justify-between pt-2">
          <Link
            to={`/projects/${project.slug}`}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-cyan-400 hover:text-cyan-300 transition-colors group/link"
          >
            <span>View Case Study</span>
            <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
          </Link>

          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-slate-500 hover:text-slate-300 font-mono transition-colors flex items-center gap-1"
          >
            <span>Live Site</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>
    </div>
  );
}
