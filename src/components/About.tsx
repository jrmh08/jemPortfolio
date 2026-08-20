import { useState, useEffect, useRef } from "react";
import { animate, stagger } from "animejs";
import { IconMail, IconGithub, IconLinkedin, IconCopy, IconCheck, IconArrowRight } from "./Icons";

// ─── PLACEHOLDER — update these with your real info ───
const YOUR_EMAIL    = 'juinio.jja@gmail.com';
const YOUR_LINKEDIN = 'https://www.linkedin.com/in/jeremiah-jacob-anthony-juinio-958860376';
const YOUR_GITHUB   = 'https://github.com/jrmh08';

// ─── PLACEHOLDER — update with your real story ────────
const STORY_PARAGRAPHS = [
  "Hi, I'm Jeremiah — a software developer with a strong foundation in both front-end and back-end technologies. I'm passionate about creating efficient, visually appealing, and user-friendly solutions.",
  "I graduated Bachelor of Science in Information Technology in July 2026 at the University of San Carlos, Talamban Campus, where I've honed my skills in programming, UI/UX design, and hardware servicing.",
  "My core traits include a positive attitude, attention to detail, and a deep willingness to learn new things. Whether working independently or as part of a team, I approach every challenge with flexibility and honest dedication.",
  "I am actively looking for opportunities to contribute my skills and adapt to the ever-evolving IT industry. If you're looking for a dedicated developer to join your team, let's connect!"
];

// ─── PLACEHOLDER — update with your skills/tools ──────
const SKILL_GROUPS: { label: string; skills: string[] }[] = [
  {
    label: 'Frontend & UI',
    skills: ['JavaScript', 'HTML', 'CSS', 'Figma', 'UI/UX Design', 'Canva'],
  },
  {
    label: 'Backend & Data',
    skills: ['Node.js', 'Express.js', 'MySQL', 'Java', 'Python', 'C'],
  },
  {
    label: 'Soft Skills',
    skills: ['Detail-oriented', 'Adaptable', 'Team Player', 'Independent'],
  },
  {
    label: 'Languages',
    skills: ['English', 'Cebuano', 'Filipino'],
  },
];

// ─── PLACEHOLDER — update with your real experiences ─────
const EXPERIENCES: { role: string; company: string; period: string; contributions: string[]; tags: string[] }[] = [
  {
    role: "Software Engineer Associate Intern (CIO Sd)",
    company: "Accenture - Cebu",
    period: "April 2026 - July 2026",
    contributions: [
      "Resolved 3 Software Composition Analysis (SCA) vulnerabilities flagged in the CI pipeline, closing out security debt ahead of the sprint deadline.",
      "Created a minigame as an energizer for the Monthly Meeting, resulting in noticeably higher engagement and positive feedback from the team.",
    ],
    tags: ["Typescript", "Node.js", "Supabase", "Tailwind", "VS Code"],
  },
  {
    role: "Tech Specialist Intern",
    company: "Zenpos.co",
    period: "August 2025 – January 2026",
    contributions: [
      "Pre-configured and deployed 80+ receipt printers and 25 POS devices ahead of client go-live, ensuring zero setup delays on rollout day",
      "Physically installed pre-deployed POS devices on-site, coordinating with the client’s staff for a smooth setup on launch day.",
      "Diagnosed and repaired 5 POS units with screen failures, restoring them to full working order for redeployment",
      "Delivered 10 boxes of POS devices to cargo with 100% order accuracy, preventing delivery delays across multiple client sites",
    ],
    tags: ["Hardware", "POS Systems", "Customer Support"],
  },
];

export default function About() {
  const [copied, setCopied] = useState(false);
  const [panel, setPanel] = useState<'about' | 'experiences'>('about');
  const aboutPanelRef = useRef<HTMLDivElement>(null);
  const expPanelRef   = useRef<HTMLDivElement>(null);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(YOUR_EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // fallback
    }
  };

  const isFirstRender = useRef(true);

  // Animate About panel on first mount and when returning from experiences
  useEffect(() => {
    if (panel === 'about' && aboutPanelRef.current) {
      const targets = aboutPanelRef.current.querySelectorAll(".anime-init");
      if (isFirstRender.current) {
        isFirstRender.current = false;
        animate(targets, {
          opacity: [0, 1],
          translateY: [28, 0],
          duration: 650,
          delay: stagger(90, { start: 80 }),
          ease: "outExpo",
        });
      } else {
        animate(targets, {
          opacity: [0, 1],
          translateX: [-32, 0],
          duration: 500,
          delay: stagger(70, { start: 60 }),
          ease: "outExpo",
        });
      }
    }
  }, [panel]);

  // Animate Experiences panel whenever it becomes visible
  useEffect(() => {
    if (panel === 'experiences' && expPanelRef.current) {
      const targets = expPanelRef.current.querySelectorAll(".exp-anime-init");
      animate(targets, {
        opacity: [0, 1],
        translateX: [32, 0],
        duration: 500,
        delay: stagger(70, { start: 60 }),
        ease: "outExpo",
      });
    }
  }, [panel]);

  return (
    <section
      id="section-about"
      aria-label="About me"
      className="w-full flex-1 overflow-hidden"
    >
      {/* ── Sliding track: two panels side-by-side ── */}
      <div
        className="flex w-[200%] h-full transition-transform duration-500 ease-[cubic-bezier(0.4,0,0.2,1)]"
        style={{ transform: panel === 'about' ? 'translateX(0%)' : 'translateX(-50%)' }}
      >

        {/* ════ PANEL 1 — About ════ */}
        <div
          ref={aboutPanelRef}
          className="w-1/2 overflow-y-auto py-12 px-6"
        >
          <div className="max-w-3xl mx-auto flex flex-col gap-8">

            {/* Section Header */}
            <div>
              <div className="anime-init border-b border-border/60 pb-6">
                <p className="text-xs font-bold uppercase tracking-wider text-accent mb-1 font-body">
                  About
                </p>
                <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
                  <h2 className="text-3xl font-extrabold font-heading">
                    <span className="gradient-text">A bit about me</span>
                  </h2>
                  <button
                    id="about-experiences-btn"
                    onClick={() => setPanel('experiences')}
                    className="glow-card inline-flex items-center gap-2 self-start sm:self-auto px-5 py-2.5 rounded-xl text-xs font-semibold text-white gradient-bg transition-all duration-300 cursor-pointer hover:-translate-x-0.5 active:translate-y-0"
                    aria-label="Go to Experiences"
                  >
                    Experiences
                    <IconArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Story Paragraphs */}
            <div className="anime-init flex flex-col gap-4 text-ink-light leading-relaxed text-base font-body">
              {STORY_PARAGRAPHS.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>

            {/* Skills & Tools */}
            <div className="anime-init glass-card rounded-2xl p-6 shadow-xs glow-card flex flex-col gap-6 font-body border border-accent/75 bg-accent/1 hover:-translate-y-3 transition-all duration-300">
              <h3 className="text-md font-bold uppercase tracking-wider text-accent">
                Skills &amp; Tools
              </h3>
              <div className="flex flex-col gap-5">
                {SKILL_GROUPS.map((group) => (
                  <div key={group.label} className="flex flex-col sm:flex-row sm:items-center gap-3">
                    <span className="text-xs font-bold text-muted-2 w-28 shrink-0 uppercase tracking-wider">
                      {group.label}
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {group.skills.map((skill) => (
                        <span
                          key={skill}
                          className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full border border-border text-xs font-semibold text-muted bg-surface hover:border-accent hover:text-accent hover:bg-accent/4 transition-colors duration-150 cursor-default select-none shadow-xxs"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Let's Connect */}
            <div className="anime-init glass-card rounded-2xl p-6 shadow-xs glow-card flex flex-col gap-6 font-body border border-accent/75 bg-accent/1 hover:-translate-y-3 transition-all duration-300">
              <div>
                <h3 className="text-xl font-bold font-heading text-accent mb-1.5">
                  Let's connect
                </h3>
                <p className="text-sm leading-relaxed text-muted">
                  I'm always open to interesting conversations, collaborations, or just a coffee chat. Feel free to reach out — I'll get back to you promptly.
                </p>
              </div>

              {/* Email row */}
              <div className="flex items-center gap-3 flex-wrap">
                <span className="text-sm font-semibold select-all text-ink bg-bg px-3 py-1.5 rounded-lg border border-border">
                  {YOUR_EMAIL}
                </span>
                <button
                  id="about-copy-email-btn"
                  onClick={handleCopyEmail}
                  className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-bold transition-all border cursor-pointer select-none ${
                    copied
                      ? 'border-accent bg-accent/8 text-accent shadow-xs'
                      : 'border-border bg-surface text-muted hover:border-accent hover:text-accent hover:bg-accent/5'
                  }`}
                  title="Copy email address"
                  aria-label="Copy email to clipboard"
                >
                  {copied ? (
                    <>
                      <IconCheck className="w-3.5 h-3.5" strokeWidth={3} />
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <IconCopy className="w-3.5 h-3.5" />
                      <span>Copy Address</span>
                    </>
                  )}
                </button>
              </div>

              <div className="w-full h-px bg-border/40" />

              {/* Social links */}
              <div className="flex items-center gap-3 flex-wrap">
                <a
                  href={`mailto:${YOUR_EMAIL}`}
                  id="about-email-link"
                  className="flex items-center gap-2 px-4.5 py-2.5 rounded-lg text-xs font-bold text-muted border border-border hover:border-accent hover:text-accent hover:bg-accent/5 bg-surface transition-all duration-150 cursor-pointer shadow-xxs"
                  aria-label="Send email"
                >
                  <IconMail className="w-4.5 h-4.5" />
                  <span>Email</span>
                </a>
                <a
                  href={YOUR_LINKEDIN}
                  id="about-linkedin-link"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4.5 py-2.5 rounded-lg text-xs font-bold text-muted border border-border hover:border-accent hover:text-accent hover:bg-accent/5 bg-surface transition-all duration-150 cursor-pointer shadow-xxs"
                  aria-label="LinkedIn profile"
                >
                  <IconLinkedin className="w-4.5 h-4.5" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={YOUR_GITHUB}
                  id="about-github-link"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4.5 py-2.5 rounded-lg text-xs font-bold text-muted border border-border hover:border-accent hover:text-accent hover:bg-accent/5 bg-surface transition-all duration-150 cursor-pointer shadow-xxs"
                  aria-label="GitHub profile"
                >
                  <IconGithub className="w-4.5 h-4.5" />
                  <span>GitHub</span>
                </a>
              </div>
            </div>

          </div>
        </div>

        {/* ════ PANEL 2 — Experiences ════ */}
        <div
          ref={expPanelRef}
          className="w-1/2 overflow-y-auto py-12 px-6"
        >
          <div className="max-w-3xl mx-auto flex flex-col gap-8">

            {/* Header with Back button */}
            <div className="exp-anime-init border-b border-border/60 pb-6">
              <div className="flex items-center gap-3 mb-3">
                <button
                  id="experiences-back-btn"
                  onClick={() => setPanel('about')}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold text-muted border border-border bg-surface hover:border-accent hover:text-accent hover:bg-accent/5 transition-all duration-200 cursor-pointer shadow-xxs hover:translate-x-0.5 active:translate-x-0"
                  aria-label="Go back to About"
                >
                  <IconArrowRight className="w-3.5 h-3.5 rotate-180" />
                  Back
                </button>
              </div>
              <p className="text-xs font-bold uppercase tracking-wider text-accent mb-1 font-body">
                Career
              </p>
              <h2 className="text-3xl font-extrabold font-heading">
                <span className="gradient-text">Experiences</span>
              </h2>
            </div>

            {/* Experience cards */}
            <div className="flex flex-col gap-4">
              {EXPERIENCES.map((exp, i) => (
                <div
                  key={i}
                  className="exp-anime-init glass-card glow-card rounded-2xl p-6 shadow-xs flex flex-col gap-3 font-body border border-accent/50 hover:border-accent/100 transition-all duration-300 hover:-translate-y-3 bg-accent/1"
                >
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1">
                    <div>
                      <h3 className="text-base font-bold font-heading text-ink">{exp.role}</h3>
                      <p className="text-sm font-semibold text-accent">{exp.company}</p>
                    </div>
                    <span className="text-xs font-semibold text-muted-2 bg-surface border border-border px-3 py-1 rounded-full shrink-0 self-start">
                      {exp.period}
                    </span>
                  </div>
                  <ul className="flex flex-col gap-1.5 pl-1">
                    {exp.contributions.map((item, j) => (
                      <li key={j} className="flex items-start gap-2 text-sm leading-relaxed text-ink-light">
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-accent shrink-0" aria-hidden="true" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap gap-2">
                    {exp.tags.map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center px-3 py-1 rounded-full border border-border text-xs font-semibold text-muted bg-surface hover:border-accent hover:text-accent transition-colors duration-150 cursor-default select-none shadow-xxs"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
