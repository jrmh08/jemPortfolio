import { useState, useEffect } from 'react';
import { IconExternalLink, IconCode, IconMoreVertical } from './Icons';

// ─── PLACEHOLDER — replace with your real projects ────
interface Project {
  id: string;
  title: string;
  description: string;
  date: string;
  tags: string[];
  status: 'Completed' | 'In Progress' | 'Concept';
  demoUrl?: string;
  repoUrl?: string;
}

const PROJECTS: Project[] = [
  {
    id: 'project-1',
    title: 'Project Alpha',
    description: 'A full-stack web application for managing and visualising real-time data.',
    date: 'May 2026',
    tags: ['React', 'TypeScript', 'Node.js', 'PostgreSQL'],
    status: 'Completed',
    demoUrl: 'https://example.com',
    repoUrl: 'https://github.com/yourhandle/project-alpha',
  },
  {
    id: 'project-2',
    title: 'Project Beta',
    description: 'An open-source developer tool that accelerates CI/CD pipelines for engineering teams.',
    date: 'Apr 2026',
    tags: ['Python', 'FastAPI', 'Docker', 'Redis'],
    status: 'Completed',
    repoUrl: 'https://github.com/yourhandle/project-beta',
  },
  {
    id: 'project-3',
    title: 'Project Gamma',
    description: 'A data visualisation dashboard that surfaces insights from large datasets for stakeholders.',
    date: 'Mar 2026',
    tags: ['Next.js', 'D3.js', 'Tailwind CSS', 'Vercel'],
    status: 'In Progress',
    demoUrl: 'https://example.com',
    repoUrl: 'https://github.com/yourhandle/project-gamma',
  },
  {
    id: 'project-4',
    title: 'Project Delta',
    description: 'A mobile-first task management app with offline-first design and smooth micro-interactions.',
    date: 'Feb 2026',
    tags: ['React Native', 'Expo', 'SQLite'],
    status: 'In Progress',
    repoUrl: 'https://github.com/yourhandle/project-delta',
  },
  {
    id: 'project-5',
    title: 'Project Epsilon',
    description: 'A CLI tool for automated environment setup with a plugin system and REST API.',
    date: 'Jan 2026',
    tags: ['Go', 'Bash', 'GitHub Actions'],
    status: 'Completed',
    repoUrl: 'https://github.com/yourhandle/project-epsilon',
  },
  {
    id: 'project-6',
    title: 'Project Zeta',
    description: 'An experimental WebAssembly renderer exploring real-time 3D scenes in the browser.',
    date: 'Dec 2025',
    tags: ['Rust', 'WebAssembly', 'Three.js'],
    status: 'Concept',
    demoUrl: 'https://example.com',
    repoUrl: 'https://github.com/yourhandle/project-zeta',
  },
];

// ─── Status Badge ──────────────────────────────────────────
function StatusBadge({ status }: { status: Project['status'] }) {
  if (status === 'Completed') {
    return (
      <span className="px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-emerald-50 text-emerald-700 border border-emerald-200 whitespace-nowrap">
        ✓ Done
      </span>
    );
  }
  if (status === 'In Progress') {
    return (
      <span className="px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-sky-50 text-sky-700 border border-sky-200 whitespace-nowrap">
        ● Active
      </span>
    );
  }
  return (
    <span className="px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-bg text-muted-2 border border-border whitespace-nowrap">
      Concept
    </span>
  );
}

// ─── Project Card ───────────────────────────────────────
function ProjectCard({ project }: { project: Project }) {
  const [openMenu, setOpenMenu] = useState(false);

  // Close menu when clicking outside
  useEffect(() => {
    if (!openMenu) return;
    const handle = () => setOpenMenu(false);
    document.addEventListener('click', handle);
    return () => document.removeEventListener('click', handle);
  }, [openMenu]);

  return (
    <article
      id={project.id}
      className="bg-surface border border-border rounded-2xl p-6 flex flex-col gap-4 shadow-xs hover:shadow-md hover:-translate-y-1 transition-all duration-300 relative group"
      aria-label={project.title}
    >
      {/* 3-dot menu */}
      <div className="absolute top-5 right-5 z-10">
        <button
          onClick={(e) => { e.stopPropagation(); setOpenMenu(!openMenu); }}
          className="p-1.5 rounded-lg hover:bg-bg transition-colors text-muted hover:text-ink cursor-pointer"
          aria-label="Project options"
        >
          <IconMoreVertical className="w-5 h-5" />
        </button>

        {/* Dropdown */}
        {openMenu && (
          <div className="absolute right-0 mt-1 w-44 bg-surface border border-border rounded-xl shadow-lg py-1.5 overflow-hidden animate-fade-in">
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 px-4 py-2.5 text-xs font-semibold text-ink-light hover:bg-bg transition-colors"
                onClick={(e) => e.stopPropagation()}
              >
                <IconExternalLink className="w-4 h-4 text-muted" />
                Live Demo
              </a>
            )}
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 px-4 py-2.5 text-xs font-semibold text-ink-light hover:bg-bg transition-colors"
                onClick={(e) => e.stopPropagation()}
              >
                <IconCode className="w-4 h-4 text-muted" />
                Source Code
              </a>
            )}
          </div>
        )}
      </div>

      {/* Header Row: Title and Status */}
      <div className="flex flex-col gap-1 pr-10">
        <h3 className="text-xl font-bold font-heading text-ink group-hover:text-accent transition-colors leading-tight">
          {project.title}
        </h3>
        <p className="text-xs text-muted-2 font-medium font-body uppercase tracking-wider">{project.date}</p>
      </div>

      <div className="flex items-center mt-1">
        <StatusBadge status={project.status} />
      </div>

      {/* Description */}
      <p className="text-sm text-muted leading-relaxed font-body line-clamp-3 mb-2 flex-1">
        {project.description}
      </p>

      {/* Tags */}
      <div className="flex flex-wrap gap-2 mb-4">
        {project.tags.map(tag => (
          <span key={tag} className="px-2.5 py-1 bg-bg text-ink-light rounded-lg text-xs font-medium border border-border/50">
            {tag}
          </span>
        ))}
      </div>

      {/* Action buttons (Bottom) */}
      <div className="flex gap-2.5 mt-auto pt-2 border-t border-border/50">
        {project.demoUrl && (
          <a
            href={project.demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            id={`${project.id}-demo-link`}
            className="flex-1 text-center flex items-center justify-center gap-2 text-sm py-2.5 px-3 bg-accent hover:bg-accent-hov text-white font-semibold rounded-xl shadow-sm transition-all duration-200 transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
          >
            <IconExternalLink className="w-4 h-4" />
            Live
          </a>
        )}
        {project.repoUrl && (
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            id={`${project.id}-repo-link`}
            className={`${project.demoUrl ? 'flex-1' : 'w-full'} text-center flex items-center justify-center gap-2 text-sm py-2.5 px-3 border-2 border-border hover:border-accent/60 hover:text-accent hover:bg-accent/5 text-ink-light font-semibold rounded-xl transition-all duration-200 cursor-pointer`}
          >
            <IconCode className="w-4 h-4" />
            Source
          </a>
        )}
      </div>
    </article>
  );
}

// ─── Projects Page ──────────────────────────────────────
export default function Projects() {
  return (
    <section
      id="section-projects"
      aria-label="Projects"
      className="w-full flex-1 py-16 px-6 lg:py-24"
    >
      <div className="max-w-5xl mx-auto flex flex-col gap-10">

        {/* ── Header ────────────────────── */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 border-b border-border/60 pb-8">
          <div>
            <h1 className="text-4xl md:text-5xl font-extrabold font-heading text-ink tracking-tight">Portfolio</h1>
            <p className="text-base text-muted mt-2 font-body max-w-lg">
              A collection of my recent work, side projects, and open-source contributions.
            </p>
          </div>
          <a
            href="https://github.com/yourhandle"
            target="_blank"
            rel="noopener noreferrer"
            id="projects-github-link"
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-ink hover:bg-ink-light rounded-xl shadow-sm transition-all duration-200 transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
          >
            <IconExternalLink className="w-4 h-4" />
            View all on GitHub
          </a>
        </div>

        {/* ── Project Cards Grid ──────────── */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROJECTS.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

      </div>
    </section>
  );
}
