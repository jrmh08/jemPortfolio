import {
  IconGithub,
  IconLinkedin,
  IconMail,
  IconDownload,
  IconHome,
  IconUser,
  IconLayers,
  IconBookOpen
} from './Icons';

// ─── PLACEHOLDER — update these with your real info ───
const YOUR_EMAIL    = 'juinio.jja@gmail.com';
const YOUR_LINKEDIN = 'https://www.linkedin.com/in/jeremiah-jacob-anthony-juinio-958860376';
const YOUR_GITHUB   = 'https://github.com/jrmh08';
const YOUR_RESUME   = '/resume.pdf';

type Tab = 'home' | 'about' | 'projects';

interface NavbarProps {
  activeTab: Tab;
  onTabChange: (tab: Tab) => void;
}

const TABS: { id: Tab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'home',     label: 'Home',     icon: IconHome },
  { id: 'about',    label: 'About',    icon: IconUser },
  { id: 'projects', label: 'Projects', icon: IconLayers },
];

export default function Navbar({ activeTab, onTabChange }: NavbarProps) {
  return (
    <header className="sticky top-0 z-50 w-full bg-surface border-b border-border shadow-xs">
      <nav
        className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between gap-4"
        role="navigation"
        aria-label="Main navigation"
      >
        {/* ── Logo / Name ──────────────────────────── */}
        <button
          id="nav-logo"
          onClick={() => onTabChange('home')}
          className="flex items-center gap-2.5 font-heading font-bold text-lg text-ink cursor-pointer transition-opacity hover:opacity-85"
          aria-label="Go to Home"
        >
          <div className="w-9 h-9 rounded-lg bg-accent flex items-center justify-center text-white shadow-xs">
            <IconBookOpen className="w-5 h-5" strokeWidth={2.25} />
          </div>
          <span className="tracking-tight font-heading">Jem</span>
        </button>

        {/* ── Main Tabs ────────────────────────────── */}
        <div className="flex items-center gap-1" role="tablist" aria-label="Portfolio sections">
          {TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                id={`nav-tab-${tab.id}`}
                role="tab"
                aria-selected={isActive}
                onClick={() => onTabChange(tab.id)}
                className={`flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium rounded-lg transition-all duration-150 cursor-pointer ${
                  isActive
                    ? 'bg-accent/8 text-accent border border-accent/15'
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
          {/* Email */}
          <a
            href={`mailto:${YOUR_EMAIL}`}
            id="nav-email-link"
            className="p-2 rounded-lg text-muted transition-colors hover:text-accent hover:bg-accent/5 hidden sm:flex"
            aria-label="Send email"
            title={YOUR_EMAIL}
          >
            <IconMail className="w-[18px] h-[18px]" />
          </a>
          {/* LinkedIn */}
          <a
            href={YOUR_LINKEDIN}
            id="nav-linkedin-link"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-lg text-muted transition-colors hover:text-accent hover:bg-accent/5 hidden sm:flex"
            aria-label="LinkedIn profile"
          >
            <IconLinkedin className="w-[18px] h-[18px]" />
          </a>
          {/* GitHub */}
          <a
            href={YOUR_GITHUB}
            id="nav-github-link"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-lg text-muted transition-colors hover:text-accent hover:bg-accent/5 hidden sm:flex"
            aria-label="GitHub profile"
          >
            <IconGithub className="w-[18px] h-[18px]" />
          </a>

          {/* Divider */}
          <span className="w-px h-5 bg-border mx-1 hidden sm:block" aria-hidden="true" />

          {/* Resume Download */}
          <a
            href={YOUR_RESUME}
            id="nav-resume-btn"
            download
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-accent hover:bg-accent-hov rounded-lg shadow-xs transition-all duration-150 transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
          >
            <IconDownload className="w-3.5 h-3.5" />
            <span>Resume</span>
          </a>
        </div>
      </nav>
    </header>
  );
}
