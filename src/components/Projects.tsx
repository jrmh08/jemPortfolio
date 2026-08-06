import { useState, useEffect, useRef } from 'react';
import { animate, stagger } from 'animejs';
import { IconExternalLink, IconCode, IconMoreVertical } from './Icons';

const GITHUB_USERNAME = 'jrmh08';

export interface Project {
  id: string;
  title: string;
  description: string;
  date: string;
  tags: string[];
  status: 'Completed' | 'In Progress' | 'Concept';
  demoUrl?: string;
  repoUrl?: string;
}

// Add the names of public GitHub repositories you want to fetch and display automatically
const PUBLIC_GITHUB_REPOS = [
  'jemPortfolio',
  'Reckon'
];

// Add any private repositories or manual projects here
const MANUAL_PROJECTS: Project[] = [
  {
    id: 'private-project-1',
    title: 'Learnly',
    description: 'A Quiz Generator app made for enhanced learning.',
    date: 'Apr 2026',
    tags: ['Node.js', 'TypeScript', 'Tailwind', 'Supabase', 'CSS'],
    status: 'Completed',
    // Omit repoUrl since it is private
    demoUrl: 'https://learnly-study.vercel.app/',
  }
];

// ─── Status Badge ──────────────────────────────────────────
function StatusBadge({ status }: { status: Project['status'] }) {
  if (status === 'Completed') {
    return (
      <span className="px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 whitespace-nowrap">
        ✓ Done
      </span>
    );
  }
  if (status === 'In Progress') {
    return (
      <span className="px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-sky-500/10 text-sky-400 border border-sky-500/30 whitespace-nowrap">
        ● Active
      </span>
    );
  }
  return (
    <span className="px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-surface text-muted-2 border border-border whitespace-nowrap">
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
      className="glass-card rounded-2xl p-6 flex flex-col gap-4 shadow-xs glow-card hover:-translate-y-1 transition-all duration-300 relative group"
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
            className="flex-1 text-center flex items-center justify-center gap-2 text-sm py-2.5 px-3 gradient-bg btn-glow text-white font-semibold rounded-xl transition-all duration-200 transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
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
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Fetch more repos to ensure we catch the allowlisted ones
    fetch(`https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=100`)
      .then(res => res.json())
      .then((data: any[]) => {
        const fetchedProjects: Project[] = data
          .filter(repo => PUBLIC_GITHUB_REPOS.includes(repo.name))
          .map(repo => ({
            id: repo.id.toString(),
            title: repo.name,
            description: repo.description || 'No description provided.',
            date: new Date(repo.updated_at).toLocaleDateString('en-US', { month: 'short', year: 'numeric' }),
            tags: repo.topics && repo.topics.length > 0 ? repo.topics : (repo.language ? [repo.language] : []),
            status: 'Completed', // Using 'Completed' as default for fetched repos
            demoUrl: repo.homepage || undefined,
            repoUrl: repo.html_url
          }));
        
        setProjects([...MANUAL_PROJECTS]);
        setLoading(false);
      })
      .catch(err => {
        console.error("Failed to fetch GitHub repos", err);
        // Fallback to manual projects if fetch fails
        setProjects(MANUAL_PROJECTS);
        setLoading(false);
      });
  }, []);

  // Animate cards after data loads
  useEffect(() => {
    if (!loading && gridRef.current) {
      const cards = gridRef.current.querySelectorAll('article');
      animate(cards, {
        opacity: [0, 1],
        translateY: [40, 0],
        scale: [0.94, 1],
        duration: 600,
        delay: stagger(80, { start: 50 }),
        ease: 'outExpo',
      });
    }
  }, [loading]);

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
            <h1 className="text-4xl md:text-5xl font-extrabold font-heading tracking-tight">
              <span className="gradient-text">Portfolio</span>
            </h1>
            <p className="text-base text-muted mt-2 font-body max-w-lg">
              A collection of my recent work, side projects, and open-source contributions.
            </p>
          </div>
          <a
            href={`https://github.com/${GITHUB_USERNAME}`}
            target="_blank"
            rel="noopener noreferrer"
            id="projects-github-link"
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-ink-light border-2 border-border hover:border-accent hover:text-accent hover:bg-accent/5 rounded-xl transition-all duration-200 cursor-pointer hover:-translate-y-0.5"
          >
            <IconExternalLink className="w-4 h-4" />
            View all on GitHub
          </a>
        </div>

        {/* ── Project Cards Grid ──────────── */}
        {loading ? (
          <div className="flex justify-center items-center py-20">
            <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-accent"></div>
          </div>
        ) : (
          <div ref={gridRef} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        )}

      </div>
    </section>
  );
}
