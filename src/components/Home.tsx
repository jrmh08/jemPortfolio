import { useEffect, useRef } from "react";
import { animate, stagger, createTimer } from "animejs";
import { IconArrowRight, IconLayers, IconCode, IconGithub, IconBookOpen } from "./Icons";
import MyPic from "../assets/grad pic 4by5 cropped.jpg"

const YOUR_NAME  = "Jeremiah Juinio";
const YOUR_TITLE = "Software Developer & UI/UX Enthusiast";
const YOUR_PITCH = "Passionate about learning, problem-solving, and creating efficient, visually appealing, and user-friendly solutions. I am driven to expand my knowledge and adapt to the ever-evolving IT industry.";

const STATS = [
  { icon: <IconLayers />,   target: 6,  suffix: "+",  label: "Total Projects",  colorText: "text-orange-400",  colorBg: "bg-orange-500/10" },
  { icon: <IconCode />,     target: 2,  suffix: "+",  label: "Years Coding",    colorText: "text-emerald-400", colorBg: "bg-emerald-500/10" },
  { icon: <IconGithub />,   target: 10, suffix: "+",  label: "Repositories",   colorText: "text-indigo-400",  colorBg: "bg-indigo-500/10" },
  { icon: <IconBookOpen />, target: 12, suffix: "",   label: "Technologies",    colorText: "text-sky-400",     colorBg: "bg-sky-500/10" },
];

interface HomeProps {
  onViewWork: () => void;
  onAbout: () => void;
}

export default function Home({ onViewWork, onAbout }: HomeProps) {
  const heroRef = useRef<HTMLDivElement>(null);
  const statRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    if (heroRef.current) {
      const targets = heroRef.current.querySelectorAll(".anime-init");
      animate(targets, {
        opacity: [0, 1],
        translateY: [32, 0],
        duration: 700,
        delay: stagger(100, { start: 100 }),
        ease: "outExpo",
      });
    }

    STATS.forEach((stat, i) => {
      const el = statRefs.current[i];
      if (!el) return;
      let current = 0;
      createTimer({
        duration: 1400,
        delay: 600 + i * 120,
        onUpdate: (self) => {
          current = Math.round((self.progress / 100) * stat.target);
          el.textContent = `${current}${stat.suffix}`;
        },
        onComplete: () => {
          el.textContent = `${stat.target}${stat.suffix}`;
        },
      });
    });
  }, []);

  return (
    <section
      id="section-home"
      aria-label="Home"
      className="flex-1 flex flex-col items-center justify-center px-6 py-20 lg:py-24 relative overflow-hidden"
    >
      <div
        className="blob-drift pointer-events-none absolute -top-32 -left-32 w-[480px] h-[480px] rounded-full opacity-[0.07]"
        style={{ background: "radial-gradient(circle, #0D7A5F 0%, #00C9A7 60%, transparent 80%)" }}
        aria-hidden="true"
      />
      <div
        className="blob-drift pointer-events-none absolute -bottom-40 -right-40 w-[520px] h-[520px] rounded-full opacity-[0.055]"
        style={{ background: "radial-gradient(circle, #00C9A7 0%, #0D7A5F 60%, transparent 80%)", animationDelay: "-7s" }}
        aria-hidden="true"
      />

      <div ref={heroRef} className="w-full max-w-5xl mx-auto flex flex-col items-center text-center relative z-10">

        <div className="anime-init inline-flex items-center gap-2 mb-8 px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase bg-accent/10 text-accent border border-accent/25">
          <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse inline-block" aria-hidden="true" />
          Open to opportunities
        </div>

        <div className="mb-5 btn-glow rounded-xl duration-200">
          <img
            src={MyPic}
            alt="Profile"
            className="h-100 rounded-xl"
          />
        </div>

        <h1 className="anime-init text-5xl sm:text-7xl md:text-8xl font-extrabold mb-5 leading-none tracking-tight font-heading">
          <span className="gradient-text">{YOUR_NAME}</span>
        </h1>

        <p className="anime-init text-lg sm:text-xl md:text-2xl mb-6 font-medium text-muted font-heading">
          {YOUR_TITLE}
        </p>

        <div className="anime-init w-20 h-1 rounded-full mb-8 gradient-bg" aria-hidden="true" />

        <p className="anime-init max-w-xl text-sm sm:text-base md:text-lg leading-relaxed text-muted mb-12 font-body">
          {YOUR_PITCH}
        </p>

        <div className="anime-init flex items-center gap-4 flex-wrap justify-center mb-16">
          <button
            id="home-cta-view-work"
            onClick={onViewWork}
            className="glow-card inline-flex items-center gap-2 px-7 py-3.5 text-sm font-bold text-white gradient-bg rounded-xl transition-all duration-200 hover:-translate-y-2 active:translate-y-0 cursor-pointer"
          >
            View my work
            <IconArrowRight className="w-4 h-4" />
          </button>
          <a
            href="#section-about"
            id="home-cta-about"
            onClick={(e) => { e.preventDefault(); onAbout(); }}
            className="inline-flex items-center gap-2 px-7 py-3.5 text-sm font-bold text-ink-light border-2 border-border hover:border-accent hover:text-accent hover:bg-accent/5 rounded-xl transition-all duration-200 cursor-pointer hover:-translate-y-2"
          >
            About me
          </a>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full">
          {STATS.map((stat, i) => (
            <div
              key={stat.label}
              className="anime-init glass-card rounded-2xl p-5 text-left shadow-xs glow-card hover:-translate-y-5 transition-all duration-300 cursor-default flex flex-col items-start group border border-accent/50 bg-accent/2"
            >
              <div className={`w-10 h-10 rounded-xl ${stat.colorBg} flex items-center justify-center ${stat.colorText} mb-4 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3`}>
                <div className="w-5 h-5 [&>svg]:w-full [&>svg]:h-full">{stat.icon}</div>
              </div>
              <div className="text-3xl font-extrabold font-heading text-ink">
                <span ref={el => { statRefs.current[i] = el; }}>0{stat.suffix}</span>
              </div>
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
