import React from 'react';
import { Link } from 'react-router-dom';
import { 
  GraduationCap, 
  Award, 
  Terminal, 
  Globe2, 
  Clock, 
  CheckCircle2, 
  ArrowRight,
  ShieldCheck,
  Code2
} from 'lucide-react';
import { profileData } from '../data/profileData';

export default function AboutPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-16">
      
      {/* Header */}
      <div className="space-y-4 max-w-3xl">
        <span className="text-xs font-mono font-medium text-cyan-400 tracking-wider uppercase block">
          Background & Engineering Mindset
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
          About Michael Damilare
        </h1>
        <p className="text-lg text-slate-300 leading-relaxed">
          Full-Stack Software Engineer grounded in Computer Science fundamentals, remote agency discipline, and full lifecycle production delivery.
        </p>
      </div>

      {/* Bio Narrative */}
      <div className="space-y-6 text-base text-slate-300 leading-relaxed">
        <p>
          I am a Full-Stack Software Engineer based in Lagos, Nigeria, who has worked remotely with global teams and international clients since 2020. My experience includes contract web engineering for a prominent UK digital agency (<span className="text-white font-medium">Oxxygn Design</span>), co-founding and leading engineering at <span className="text-white font-medium">21Cents</span>, and delivering production software for infrastructure enterprises such as <span className="text-white font-medium">Three Ace Group</span> and <span className="text-white font-medium">Three Ace Energy</span>.
        </p>

        <p>
          I hold a <strong className="text-white">B.Sc. in Computer Science from Obafemi Awolowo University</strong>. My academic training provided a rigorous foundation in algorithms, relational database theory, operating systems, and network protocols. I combine this fundamental computational understanding with modern industry practices in React, Next.js, Python/Django, WordPress, and Cloudflare/AWS cloud hosting.
        </p>

        <p>
          My engineering philosophy centers on practicality: I believe technology exists to solve measurable business challenges. Whether architecting an authenticated customer onboarding portal, implementing a multi-tenant cloud interface, or optimizing high-traffic web performance to sub-second load times, I focus on clean code, strong security boundaries, and responsive usability.
        </p>
      </div>

      {/* Remote Work & Communication Standards */}
      <div className="p-6 sm:p-8 rounded-3xl bg-slate-900/50 border border-slate-800 space-y-6">
        <div className="flex items-center gap-2 text-cyan-400 font-mono text-xs uppercase tracking-wider">
          <Globe2 className="w-4 h-4" />
          <span>Remote Collaboration Discipline</span>
        </div>
        <h2 className="text-2xl font-bold text-white tracking-tight">
          How I collaborate with distributed teams
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-slate-300">
          <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800/80 space-y-1.5">
            <h3 className="font-semibold text-white flex items-center gap-2">
              <Clock className="w-4 h-4 text-cyan-400" />
              Asynchronous & Timezone Overlap
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Based in West Africa (WAT / UTC+1), with seamless daily overlap across UK (GMT/BST), European (CET), and North American morning hours.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800/80 space-y-1.5">
            <h3 className="font-semibold text-white flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              Rigorous Code Ownership
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              I leverage AI coding assistants to accelerate boilerplate and exploration, while taking personal responsibility for architecture, security audits, and production performance.
            </p>
          </div>
        </div>
      </div>

      {/* Education & Certifications */}
      <div className="space-y-8">
        <div>
          <span className="text-xs font-mono font-medium text-cyan-400 tracking-wider uppercase block mb-1">
            Academic & Professional Credentials
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
            Education & Verified Certifications
          </h2>
        </div>

        {/* Education Box */}
        <div className="p-6 rounded-2xl bg-slate-900/50 border border-slate-800 flex items-start gap-4">
          <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 shrink-0">
            <GraduationCap className="w-6 h-6" />
          </div>
          <div className="space-y-1">
            <span className="text-xs font-mono text-cyan-400 uppercase">Degree Program</span>
            <h3 className="text-lg font-bold text-white">{profileData.education.degree}</h3>
            <p className="text-sm text-slate-300 font-medium">{profileData.education.institution}</p>
            <p className="text-xs text-slate-400 leading-relaxed pt-1">
              Comprehensive curriculum covering Data Structures, Algorithm Design, Object-Oriented Programming, Database Management Systems (DBMS), and Computer Architecture.
            </p>
          </div>
        </div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {profileData.certifications.map((cert, idx) => (
            <div
              key={idx}
              className="p-5 rounded-2xl bg-slate-900/40 border border-slate-800 space-y-2 flex flex-col justify-between"
            >
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs text-slate-400 font-mono">
                  <span>{cert.issuer}</span>
                  <span className="px-2 py-0.5 rounded bg-slate-800 text-cyan-400 border border-slate-700">{cert.year}</span>
                </div>
                <h4 className="font-bold text-white text-sm leading-snug">{cert.title}</h4>
                <p className="text-xs text-slate-400 leading-relaxed">{cert.highlight}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom CTA */}
      <div className="p-8 rounded-3xl bg-gradient-to-r from-cyan-950/30 to-blue-950/30 border border-cyan-800/40 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div>
          <h3 className="text-xl font-bold text-white">Interested in reviewing my project case studies?</h3>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">Explore 15 verified websites covering React, WordPress, and Cloudflare.</p>
        </div>
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-slate-950 bg-cyan-400 hover:bg-cyan-300 transition-colors shrink-0"
        >
          <span>View Projects</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

    </div>
  );
}
