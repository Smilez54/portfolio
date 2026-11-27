import React from 'react';
import { 
  Briefcase, 
  Calendar, 
  MapPin, 
  CheckCircle2, 
  Building2, 
  Globe, 
  ArrowUpRight 
} from 'lucide-react';
import { profileData } from '../data/profileData';

export default function ExperiencePage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-12">
      
      {/* Page Header */}
      <div className="space-y-4 max-w-3xl">
        <span className="text-xs font-mono font-medium text-cyan-400 tracking-wider uppercase block">
          Work History & Track Record
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
          Professional Experience
        </h1>
        <p className="text-base text-slate-300 leading-relaxed">
          Chronological record of my software engineering career since 2019, covering founder leadership, UK agency contract engineering, and client-facing delivery.
        </p>
      </div>

      {/* Experience Timeline */}
      <div className="relative border-l border-slate-800 ml-4 sm:ml-6 space-y-12 pb-8">
        {profileData.experience.map((exp, idx) => (
          <div key={idx} className="relative pl-6 sm:pl-10 space-y-4">
            
            {/* Timeline Dot */}
            <div className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full bg-[#07090e] border-2 border-cyan-400 flex items-center justify-center">
              <div className="w-1.5 h-1.5 rounded-full bg-cyan-400"></div>
            </div>

            {/* Role Header */}
            <div className="space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                  {exp.role}
                </h2>
                <span className="text-xs font-mono px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-800/60 text-cyan-300">
                  {exp.period}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-slate-400 font-mono">
                <span className="flex items-center gap-1.5 text-slate-200 font-semibold">
                  <Building2 className="w-4 h-4 text-cyan-400" />
                  {exp.company}
                </span>
                <span>•</span>
                <span className="flex items-center gap-1.5">
                  <Briefcase className="w-4 h-4 text-slate-500" />
                  {exp.type}
                </span>
                <span>•</span>
                <span className="flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-slate-500" />
                  {exp.location}
                </span>
              </div>
            </div>

            {/* Content Card */}
            <div className="p-6 rounded-2xl bg-slate-900/50 border border-slate-800 space-y-3">
              <ul className="space-y-2.5">
                {exp.points.map((pt, pIdx) => (
                  <li key={pIdx} className="flex items-start gap-3 text-sm text-slate-300 leading-relaxed">
                    <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-1" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

          </div>
        ))}
      </div>

    </div>
  );
}
