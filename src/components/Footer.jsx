import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Cloud, Shield, Terminal, ArrowUpRight } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';
import { profileData } from '../data/profileData';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#05070a] border-t border-slate-800/80 text-slate-400 text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 lg:gap-12">
          
          {/* Column 1: Identity */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400">
                <Terminal className="w-4 h-4" />
              </div>
              <span className="font-bold text-slate-200 text-lg">
                {profileData.name}
              </span>
            </div>
            <p className="text-slate-400 max-w-md text-sm leading-relaxed">
              Full-Stack Software Engineer with 5+ years of production experience building web systems in React, Python/Django, and WordPress. Available for remote software engineering roles, full-stack contracts, and technical advisory.
            </p>
            <div className="flex items-center gap-4 pt-2">
              <a
                href={profileData.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-white transition-colors"
              >
                <GithubIcon className="w-4 h-4" />
                <span>github.com/{profileData.githubUsername}</span>
              </a>
              <span className="text-slate-700">•</span>
              <a
                href={profileData.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-sky-400 transition-colors"
              >
                <LinkedinIcon className="w-4 h-4" />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>

          {/* Column 2: Navigation */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-200 mb-4 font-mono">
              Directory
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/" className="hover:text-cyan-400 transition-colors">Overview</Link>
              </li>
              <li>
                <Link to="/projects" className="hover:text-cyan-400 transition-colors">Projects & Case Studies (15)</Link>
              </li>
              <li>
                <Link to="/experience" className="hover:text-cyan-400 transition-colors">Professional Experience</Link>
              </li>
              <li>
                <Link to="/skills" className="hover:text-cyan-400 transition-colors">Technical Skills</Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-cyan-400 transition-colors">About & Credentials</Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-cyan-400 transition-colors">Get in Touch</Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Verification & Cloud */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-200 mb-4 font-mono">
              Infrastructure & Edge
            </h3>
            <div className="space-y-3">
              <div className="p-3 rounded-lg bg-slate-900/60 border border-slate-800 text-xs space-y-1.5">
                <div className="flex items-center gap-1.5 text-amber-400 font-medium">
                  <Cloud className="w-3.5 h-3.5" />
                  <span>Hosted on Cloudflare Pages</span>
                </div>
                <p className="text-slate-500 text-[11px] leading-relaxed">
                  Fast edge distribution, global CDN caching, SSL/TLS, and Cloudflare WAF security.
                </p>
              </div>

              <div className="p-3 rounded-lg bg-slate-900/60 border border-slate-800 text-xs space-y-1.5">
                <div className="flex items-center gap-1.5 text-emerald-400 font-medium">
                  <Shield className="w-3.5 h-3.5" />
                  <span>100% Verified Project Audits</span>
                </div>
                <p className="text-slate-500 text-[11px] leading-relaxed">
                  All 15 portfolio websites are live, inspected, and verified with zero fabricated claims.
                </p>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            © {currentYear} Michael Damilare. All rights reserved.
          </div>
          <div className="flex items-center gap-4">
            <span className="font-mono text-[11px]">B.Sc. Computer Science • Obafemi Awolowo University</span>
            <span>•</span>
            <a href={`mailto:${profileData.email}`} className="hover:text-cyan-400 transition-colors">
              {profileData.email}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
