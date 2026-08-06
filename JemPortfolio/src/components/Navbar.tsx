import { useState } from 'react';
import {
  IconGithub,
  IconLinkedin,
  IconMail,
  IconDownload,
  IconHome,
  IconUser,
  IconLayers
} from './Icons';

import resume from '../../Jeremiah Juinio CV.pdf';

// ─── PLACEHOLDER — update these with your real info ───
const YOUR_EMAIL = 'juinio.jja@gmail.com';
const YOUR_LINKEDIN = 'https://www.linkedin.com/in/jeremiah-jacob-anthony-juinio-958860376';
const YOUR_GITHUB = 'https://github.com/jrmh08';
const YOUR_RESUME = `${resume}`;

type Tab = 'home' | 'about' | 'projects';

interface NavbarProps {
  activeTab: Tab;
  onTabChange: (tab: Tab) => void;
}

const TABS: { id: Tab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'home', label: 'Home', icon: IconHome },
  { id: 'about', label: 'About', icon: IconUser },
  { id: 'projects', label: 'Projects', icon: IconLayers },
];

export default function Navbar({ activeTab, onTabChange }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleTabChange = (tab: Tab) => {
    onTabChange(tab);
    setMobileOpen(false);
  };

  return (
    <header className="glass sticky top-0 z-50 w-full">
      <nav
        className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4"
        role="navigation"
        aria-label="Main navigation"
      >
        {/* ── Logo / Name ──────────────────────────── */}
        <button
          id="nav-logo"
          onClick={() => handleTabChange('home')}
          className="flex items-center gap-2.5 font-heading font-bold text-lg text-ink cursor-pointer transition-all duration-200 hover:opacity-85 hover:scale-105"
          aria-label="Go to Home"
        >
          <div className="w-9 h-9 rounded-lg gradient-bg flex items-center justify-center text-white glow-accent font-heading font-bold text-xl select-none">
            J
          </div>
          <span className="tracking-tight font-heading">Jem</span>
        </button>

        {/* ── Main Tabs (Desktop) ───────────────────── */}
        <div className="hidden sm:flex items-center gap-1" role="tablist" aria-label="Portfolio sections">
          {TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                id={`nav-tab-${tab.id}`}
                role="tab"
                aria-selected={isActive}
                onClick={() => handleTabChange(tab.id)}
                className={`flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium rounded-lg transition-all duration-200 cursor-pointer ${isActive
                    ? 'bg-accent/10 text-accent border border-accent/20 shadow-sm'
                    : 'text-muted hover:text-ink hover:bg-ink/5 border border-transparent'
                  }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* ── Right: Contact Icons + Resume ────────── */}
        <div className="flex items-center gap-1.5">
          <a
            href={`mailto:${YOUR_EMAIL}`}
            id="nav-email-link"
            className="p-2 rounded-lg text-muted transition-all duration-200 hover:text-accent hover:bg-accent/5 hover:scale-110 hidden sm:flex"
            aria-label="Send email"
            title={YOUR_EMAIL}
          >
            <IconMail className="w-[18px] h-[18px]" />
          </a>
          <a
            href={YOUR_LINKEDIN}
            id="nav-linkedin-link"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-lg text-muted transition-all duration-200 hover:text-accent hover:bg-accent/5 hover:scale-110 hidden sm:flex"
            aria-label="LinkedIn profile"
          >
            <IconLinkedin className="w-[18px] h-[18px]" />
          </a>
          <a
            href={YOUR_GITHUB}
            id="nav-github-link"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-lg text-muted transition-all duration-200 hover:text-accent hover:bg-accent/5 hover:scale-110 hidden sm:flex"
            aria-label="GitHub profile"
          >
            <IconGithub className="w-[18px] h-[18px]" />
          </a>

          <span className="w-px h-5 bg-border mx-1 hidden sm:block" aria-hidden="true" />

          <a
            href={YOUR_RESUME}
            id="nav-resume-btn"
            download
            className="btn-glow inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white gradient-bg rounded-lg transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
          >
            <IconDownload className="w-3.5 h-3.5" />
            <span>Resume</span>
          </a>

          {/* ── Mobile Hamburger ─────────────────── */}
          <button
            id="nav-mobile-menu-btn"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="sm:hidden p-2 rounded-lg text-muted hover:text-ink hover:bg-ink/5 transition-colors cursor-pointer ml-1"
            aria-label="Toggle mobile menu"
            aria-expanded={mobileOpen}
          >
            <div className="w-5 h-5 flex flex-col justify-center gap-1.5">
              <span className={`block h-0.5 bg-current rounded-full transition-all duration-300 origin-center ${mobileOpen ? 'rotate-45 translate-y-2' : ''}`} />
              <span className={`block h-0.5 bg-current rounded-full transition-all duration-300 ${mobileOpen ? 'opacity-0' : ''}`} />
              <span className={`block h-0.5 bg-current rounded-full transition-all duration-300 origin-center ${mobileOpen ? '-rotate-45 -translate-y-2' : ''}`} />
            </div>
          </button>
        </div>
      </nav>

      {/* ── Mobile Dropdown Menu ─────────────────────── */}
      {mobileOpen && (
        <div className="sm:hidden glass border-t border-border/40 px-4 py-3 flex flex-col gap-1 animate-fade-in">
          {TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                id={`nav-mobile-tab-${tab.id}`}
                role="tab"
                aria-selected={isActive}
                onClick={() => handleTabChange(tab.id)}
                className={`flex items-center gap-2 px-3 py-2.5 text-sm font-medium rounded-lg transition-all duration-200 cursor-pointer w-full text-left ${
                  isActive ? 'bg-accent/10 text-accent' : 'text-muted hover:text-ink hover:bg-ink/5'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
          <div className="flex items-center gap-2 pt-2 border-t border-border/40 mt-1">
            <a href={`mailto:${YOUR_EMAIL}`} className="p-2 rounded-lg text-muted hover:text-accent transition-colors" aria-label="Email"><IconMail className="w-5 h-5" /></a>
            <a href={YOUR_LINKEDIN} target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg text-muted hover:text-accent transition-colors" aria-label="LinkedIn"><IconLinkedin className="w-5 h-5" /></a>
            <a href={YOUR_GITHUB} target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg text-muted hover:text-accent transition-colors" aria-label="GitHub"><IconGithub className="w-5 h-5" /></a>
          </div>
        </div>
      )}
    </header>
  );
}
