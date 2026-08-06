import { useState, useEffect, useRef } from "react";
import { animate, stagger } from "animejs";
import { IconMail, IconGithub, IconLinkedin, IconCopy, IconCheck } from "./Icons";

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

export default function About() {
  const [copied, setCopied] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(YOUR_EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // fallback
    }
  };

  useEffect(() => {
    if (sectionRef.current) {
      const targets = sectionRef.current.querySelectorAll(".anime-init");
      animate(targets, {
        opacity: [0, 1],
        translateY: [28, 0],
        duration: 650,
        delay: stagger(90, { start: 80 }),
        ease: "outExpo",
      });
    }
  }, []);

  return (
    <section
      ref={sectionRef}
      id="section-about"
      aria-label="About me"
      className="section-scroll w-full flex-1 py-12 px-6"
    >
      <div className="max-w-3xl mx-auto flex flex-col gap-8">
        
        {/* ── Section Header ───────────────────────── */}
        <div className="anime-init border-b border-border/60 pb-6">
          <p className="text-xs font-bold uppercase tracking-wider text-accent mb-1 font-body">
            About
          </p>
          <h2 className="text-3xl font-extrabold font-heading">
            <span className="gradient-text">A bit about me</span>
          </h2>
        </div>

        {/* ── Story Paragraphs ───────────────────────── */}
        <div className="anime-init flex flex-col gap-4 text-ink-light leading-relaxed text-base font-body">
          {STORY_PARAGRAPHS.map((para, i) => (
            <p key={i}>
              {para}
            </p>
          ))}
        </div>

        {/* ── Skills & Tools ───────────────────────────── */}
        <div className="anime-init glass-card rounded-2xl p-6 shadow-xs flex flex-col gap-6 font-body">
          <h3 className="text-xs font-bold uppercase tracking-wider text-muted-2">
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

        {/* ── Let's Connect Block ───────────────────────── */}
        <div className="anime-init glass-card rounded-2xl p-6 shadow-xs flex flex-col gap-6 font-body">
          <div>
            <h3 className="text-xl font-bold font-heading text-ink mb-1.5">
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
    </section>
  );
}
