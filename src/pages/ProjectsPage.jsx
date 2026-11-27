import React, { useState } from 'react';
import { 
  FolderGit2, 
  UserCheck, 
  Users, 
  Filter, 
  Search, 
  ExternalLink,
  ShieldAlert
} from 'lucide-react';
import { projectsData } from '../data/projectsData';
import ProjectCard from '../components/ProjectCard';

export default function ProjectsPage() {
  const [filter, setFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filterTabs = [
    { id: 'all', label: `All Projects (${projectsData.length})` },
    { id: 'individual', label: `Individually Developed (${projectsData.filter(p => p.collaborationStatus === 'individual').length})` },
    { id: 'collaborative', label: `Collaborative (${projectsData.filter(p => p.collaborationStatus === 'collaborative').length})` },
    { id: 'react', label: 'React / Next.js' },
    { id: 'wordpress', label: 'WordPress / CMS' },
    { id: 'fintech', label: 'Fintech & Cloud' }
  ];

  const filteredProjects = projectsData.filter((project) => {
    // Search query match
    const matchesSearch = 
      project.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.techStack.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));

    if (!matchesSearch) return false;

    // Filter tab match
    if (filter === 'all') return true;
    if (filter === 'individual') return project.collaborationStatus === 'individual';
    if (filter === 'collaborative') return project.collaborationStatus === 'collaborative';
    if (filter === 'react') return project.techStack.some(t => t.includes('React') || t.includes('Next.js'));
    if (filter === 'wordpress') return project.techStack.some(t => t.includes('WordPress') || t.includes('WooCommerce'));
    if (filter === 'fintech') return project.category.includes('Fintech') || project.category.includes('Infrastructure') || project.category.includes('Web3');

    return true;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-12">
      
      {/* Header */}
      <div className="space-y-4 max-w-3xl">
        <span className="text-xs font-mono font-medium text-cyan-400 tracking-wider uppercase block">
          Verified Real-World Portfolio
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
          15 Production Projects & Detailed Engineering Case Studies
        </h1>
        <p className="text-base text-slate-300 leading-relaxed">
          Every project listed below represents an audited, verified production website. Filter between projects I personally engineered end-to-end and those where I collaborated in multi-disciplinary teams.
        </p>
      </div>

      {/* Transparency Banner */}
      <div className="p-4 sm:p-5 rounded-2xl bg-slate-900/70 border border-slate-800 flex items-start gap-3.5 text-xs sm:text-sm text-slate-300">
        <ShieldAlert className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
        <div className="space-y-1">
          <span className="font-semibold text-white block">Professional Integrity Guarantee</span>
          <p className="text-slate-400 text-xs leading-relaxed">
            I strictly delineate between <strong>individually developed platforms</strong> (9 projects where I handled end-to-end development) and <strong>collaborative projects</strong> (6 projects developed in collaboration with other engineers, designers, or agency teams). Verified from live inspections and my CV.
          </p>
        </div>
      </div>

      {/* Search & Filter Toolbar */}
      <div className="space-y-4">
        
        {/* Search Input */}
        <div className="relative max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search by technology, industry, or project name..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-900/80 border border-slate-800 text-sm text-slate-200 placeholder:text-slate-500 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-colors"
          />
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap gap-2 pt-1">
          {filterTabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setFilter(tab.id)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 ${
                filter === tab.id
                  ? 'bg-cyan-500 text-slate-950 font-semibold shadow-md shadow-cyan-500/20'
                  : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800 hover:border-slate-700'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

      </div>

      {/* Projects Grid */}
      {filteredProjects.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 rounded-2xl bg-slate-900/40 border border-slate-800/80 space-y-3">
          <p className="text-base text-slate-300 font-medium">No projects found matching your criteria.</p>
          <button
            onClick={() => { setFilter('all'); setSearchQuery(''); }}
            className="text-xs text-cyan-400 hover:text-cyan-300 underline font-mono"
          >
            Clear filters and show all 15 projects
          </button>
        </div>
      )}

    </div>
  );
}
