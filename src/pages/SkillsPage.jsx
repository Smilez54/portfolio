import React from 'react';
import { 
  Code2, 
  Layers, 
  Server, 
  Database, 
  Cloud, 
  ShieldCheck, 
  CheckSquare, 
  Cpu, 
  Terminal, 
  Sparkles 
} from 'lucide-react';
import { profileData } from '../data/profileData';

export default function SkillsPage() {
  const categories = [
    {
      title: "Programming Languages",
      icon: Code2,
      skills: profileData.skills.languages,
      description: "Core languages used for production application programming, algorithmic logic, and web services."
    },
    {
      title: "Frontend Architecture",
      icon: Layers,
      skills: profileData.skills.frontend,
      description: "Component hierarchies, single-page application routers, responsive mobile UX, and performant state management."
    },
    {
      title: "Backend & REST APIs",
      icon: Server,
      skills: profileData.skills.backend,
      description: "Server architecture in Python & PHP, token authentication, rate limiting, and third-party integrations."
    },
    {
      title: "Database Engineering",
      icon: Database,
      skills: profileData.skills.databases,
      description: "Relational database schema modeling, indexing, query optimization, and real-time backend synchronization."
    },
    {
      title: "Cloud & DevOps",
      icon: Cloud,
      skills: profileData.skills.cloudDevOps,
      description: "Hosting and edge delivery across Cloudflare Pages, AWS infrastructure, Linux VPS, and automated CI/CD."
    },
    {
      title: "Security & Hardening",
      icon: ShieldCheck,
      skills: profileData.skills.security,
      description: "Defensive web programming aligning with OWASP standards: SQLi prevention, CSRF guards, and Cloudflare WAF."
    },
    {
      title: "Testing & Quality Assurance",
      icon: CheckSquare,
      skills: profileData.skills.testingQa,
      description: "Automated test suites (Pytest, React Testing Library), manual exploratory QA, and Chrome DevTools profiling."
    },
    {
      title: "Tools & Team Collaboration",
      icon: Terminal,
      skills: profileData.skills.toolsCollaboration,
      description: "Git source control, PR review workflows, Jira/Trello agile boards, Postman API collections, and Figma handoffs."
    },
    {
      title: "AI-Assisted Engineering",
      icon: Sparkles,
      skills: profileData.skills.aiAssistedDev,
      description: "Leveraging modern AI coding tools to accelerate scaffolding and test generation while retaining strict code ownership."
    }
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-12">
      
      {/* Header */}
      <div className="space-y-4 max-w-3xl">
        <span className="text-xs font-mono font-medium text-cyan-400 tracking-wider uppercase block">
          Technical Competence
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
          Engineering Skills & Technologies
        </h1>
        <p className="text-base text-slate-300 leading-relaxed">
          Structured inventory of my technical capabilities directly supported by my CV, academic computer science training, and live production deployments.
        </p>
      </div>

      {/* Grid of Categories */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories.map((cat, idx) => {
          const Icon = cat.icon;
          return (
            <div
              key={idx}
              className="p-6 rounded-2xl bg-slate-900/50 border border-slate-800 flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400">
                  <Icon className="w-5 h-5" />
                </div>
                <h2 className="text-lg font-bold text-white tracking-tight">
                  {cat.title}
                </h2>
                <p className="text-xs text-slate-400 leading-relaxed">
                  {cat.description}
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5 pt-2 border-t border-slate-800/60">
                {cat.skills.map((skill) => (
                  <span
                    key={skill}
                    className="text-xs font-mono px-2.5 py-1 rounded bg-slate-800/80 text-cyan-300 border border-slate-700/60"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
}
