import { IconArrowRight, IconLayers, IconCode, IconGithub, IconBookOpen } from './Icons';

// ─── PLACEHOLDER — update these with your real info ───
const YOUR_NAME  = 'Jeremiah Juinio';
const YOUR_TITLE = 'Software Developer & UI/UX Enthusiast';
const YOUR_PITCH = 'Passionate about learning, problem-solving, and creating efficient, visually appealing, and user-friendly solutions. I am driven to expand my knowledge and adapt to the ever-evolving IT industry.';

const STATS = [
  { icon: <IconLayers />,    value: '6+',    label: 'Total Projects',   colorText: 'text-orange-600',  colorBg: 'bg-orange-50' },
  { icon: <IconCode />,      value: '2+',    label: 'Years Coding',     colorText: 'text-emerald-600', colorBg: 'bg-emerald-50' },
  { icon: <IconGithub />,    value: '10+',   label: 'Repositories',     colorText: 'text-indigo-600',  colorBg: 'bg-indigo-50' },
  { icon: <IconBookOpen />,  value: '12',    label: 'Technologies',     colorText: 'text-sky-600',     colorBg: 'bg-sky-50' },
];

interface HomeProps {
  onViewWork: () => void;
}

export default function Home({ onViewWork }: HomeProps) {
  return (
    <section
      id="section-home"
      aria-label="Home"
      className="flex-1 flex flex-col items-center justify-center px-6 py-20 lg:py-24"
    >
      {/* ── Hero content ──────────────────────── */}
      <div className="w-full max-w-5xl mx-auto flex flex-col items-center text-center">

        {/* Eyebrow label */}
        <div className="inline-flex items-center gap-2 mb-8 px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase bg-accent/10 text-accent border border-accent/25">
          <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse inline-block" aria-hidden="true" />
          Open to opportunities
        </div>

        {/* Name */}
        <h1 className="text-6xl sm:text-7xl md:text-8xl font-extrabold mb-5 leading-none tracking-tight text-ink font-heading">
          {YOUR_NAME}
        </h1>

        {/* Title / Tagline */}
        <p className="text-lg sm:text-xl md:text-2xl mb-6 font-medium text-muted font-heading">
          {YOUR_TITLE}
        </p>

        {/* Divider */}
        <div className="w-16 h-1 bg-border rounded-full mb-8" aria-hidden="true" />

        {/* Pitch */}
        <p className="max-w-xl text-sm sm:text-base md:text-lg leading-relaxed text-muted mb-12 font-body">
          {YOUR_PITCH}
        </p>

        {/* CTA Buttons */}
        <div className="flex items-center gap-4 flex-wrap justify-center mb-16">
          <button
            id="home-cta-view-work"
            onClick={onViewWork}
            className="inline-flex items-center gap-2 px-6 py-3 text-sm font-bold text-white bg-accent hover:bg-accent-hov rounded-xl shadow-xs transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
          >
            View my work
            <IconArrowRight className="w-4 h-4" />
          </button>
          <a
            href="#section-about"
            id="home-cta-about"
            onClick={(e) => { e.preventDefault(); }}
            className="inline-flex items-center gap-2 px-6 py-3 text-sm font-bold text-ink-light border-2 border-border hover:border-accent hover:text-accent hover:bg-accent/5 rounded-xl transition-all duration-200 cursor-pointer"
          >
            About me
          </a>
        </div>

        {/* Stats Row — More portfolio-appropriate metrics using custom icons */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full">
          {STATS.map((stat) => (
            <div
              key={stat.label}
              className="bg-surface border border-border rounded-2xl p-5 text-left shadow-xs hover:shadow-md hover:-translate-y-1 transition-all duration-300 cursor-default flex flex-col items-start group"
            >
              <div className={`w-10 h-10 rounded-xl ${stat.colorBg} flex items-center justify-center ${stat.colorText} mb-4 transition-transform group-hover:scale-110`}>
                <div className="w-5 h-5 [&>svg]:w-full [&>svg]:h-full">{stat.icon}</div>
              </div>
              <div className="text-3xl font-extrabold font-heading text-ink">{stat.value}</div>
              <div className="text-xs font-bold text-muted-2 uppercase tracking-wider mt-1.5 font-body">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
