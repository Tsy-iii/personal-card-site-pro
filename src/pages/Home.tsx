import { useEffect } from "react";
import type { CSSProperties, MouseEvent } from "react";
import {
  ArrowRight,
  Bot,
  BrainCircuit,
  CheckCircle2,
  Code2,
  Database,
  GitBranch,
  Layers3,
  Mail,
  MonitorCheck,
  PlayCircle,
  ServerCog,
  Terminal,
} from "lucide-react";
import { ParticleField } from "@/components/ParticleField";
import { Reveal } from "@/components/Reveal";
import { ResumeSection } from "@/components/ResumeSection";
import { useCounter } from "@/hooks/useCounter";
import { useInView } from "@/hooks/useInView";

const timeline = [
  {
    phase: "Foundation",
    title: "Functional Testing Discipline",
    text: "Built the habit of decomposing product behavior into clear cases, edge conditions, evidence, and release risk.",
  },
  {
    phase: "Acceleration",
    title: "Automation and API Testing",
    text: "Expanded into Python, Pytest, Selenium, and API validation to move quality checks earlier and make feedback repeatable.",
  },
  {
    phase: "Engineering",
    title: "CI, Data, and Environments",
    text: "Connected GitHub Actions, Linux, MySQL, and Docker into a practical testing workflow for stable delivery.",
  },
  {
    phase: "Next Chapter",
    title: "AI Agent Test Development",
    text: "Transitioning toward evaluation harnesses, agent behavior testing, tool-use validation, and quality engineering for AI systems.",
  },
];

const skills = [
  { name: "Python", icon: Code2, text: "Automation scripts, data checks, test utilities." },
  { name: "Pytest", icon: CheckCircle2, text: "Readable fixtures, assertions, and regression suites." },
  { name: "Selenium", icon: MonitorCheck, text: "Browser workflows with stable selectors and evidence." },
  { name: "API Testing", icon: ServerCog, text: "Contract checks, response validation, and debugging." },
  { name: "GitHub Actions", icon: GitBranch, text: "CI pipelines that keep feedback visible." },
  { name: "Linux", icon: Terminal, text: "Logs, shell workflows, and environment diagnosis." },
  { name: "MySQL", icon: Database, text: "Data verification, query checks, and state analysis." },
  { name: "Docker", icon: Layers3, text: "Reproducible test environments and local services." },
  { name: "AI Agent Testing", icon: Bot, text: "Tool-use, memory, reasoning, and agent workflow quality." },
];

const metrics = [
  { value: 1, suffix: "+", label: "Year of test engineering experience" },
  { value: 500, suffix: "+", label: "Test cases authored and maintained" },
  { value: 1000, suffix: "+", label: "Bugs filed with evidence and logs" },
];

function Metric({ value, suffix, label }: (typeof metrics)[number]) {
  const { ref, isInView } = useInView<HTMLDivElement>(0.35);
  const count = useCounter(value, isInView);
  const displayValue = isInView ? count : value;

  return (
    <div ref={ref} className="metric-card">
      <strong>
        {displayValue}
        {suffix}
      </strong>
      <span>{label}</span>
    </div>
  );
}

function SkillCard({ skill, index }: { skill: (typeof skills)[number]; index: number }) {
  const Icon = skill.icon;

  const handleMove = (event: MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width - 0.5) * 16;
    const y = ((event.clientY - rect.top) / rect.height - 0.5) * -16;
    event.currentTarget.style.setProperty("--tilt-x", `${y}deg`);
    event.currentTarget.style.setProperty("--tilt-y", `${x}deg`);
    event.currentTarget.style.setProperty("--glow-x", `${event.clientX - rect.left}px`);
    event.currentTarget.style.setProperty("--glow-y", `${event.clientY - rect.top}px`);
  };

  const reset = (event: MouseEvent<HTMLDivElement>) => {
    event.currentTarget.style.setProperty("--tilt-x", "0deg");
    event.currentTarget.style.setProperty("--tilt-y", "0deg");
  };

  return (
    <Reveal delay={index * 55}>
      <div className="skill-card" onMouseMove={handleMove} onMouseLeave={reset}>
        <div className="skill-orb">
          <Icon size={24} aria-hidden="true" />
        </div>
        <h3>{skill.name}</h3>
        <p>{skill.text}</p>
      </div>
    </Reveal>
  );
}

export default function Home() {
  useEffect(() => {
    const handlePointer = (event: PointerEvent) => {
      document.documentElement.style.setProperty("--pointer-x", `${event.clientX}px`);
      document.documentElement.style.setProperty("--pointer-y", `${event.clientY}px`);
    };

    window.addEventListener("pointermove", handlePointer);
    return () => window.removeEventListener("pointermove", handlePointer);
  }, []);

  return (
    <main className="site-shell">
      <ParticleField />
      <div className="cursor-aura" aria-hidden="true" />

      <nav className="top-nav" aria-label="Primary navigation">
        <a className="brand-mark" href="#hero" aria-label="Shutan Ye home">
          SY
        </a>
        <div className="nav-links">
          <a href="#resume">Resume</a>
          <a href="#skills">Skills</a>
          <a href="#about">Profile</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <section id="hero" className="hero-section">
        <div className="hero-copy">
          <div className="eyebrow">
            <BrainCircuit size={16} aria-hidden="true" />
            Software Test Engineer
          </div>
          <h1>Shutan Ye</h1>
          <p className="hero-lede">Transitioning to AI Agent Test Development</p>
          <p className="hero-text">
            A resume-focused portfolio for a ByteDance outsourcing Software Test Engineer with hands-on experience in
            HarmonyOS navigation testing, API validation, automation, and CI-oriented quality workflows.
          </p>
          <div className="hero-actions" aria-label="Hero actions">
            <a className="button primary" href="#resume">
              View Resume <ArrowRight size={18} aria-hidden="true" />
            </a>
            <a className="button ghost" href="mailto:306888470@qq.com">
              Contact Me <Mail size={18} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="hero-visual" aria-label="Professional AI engineer illustration">
          <div className="portrait-frame">
            <div className="developer-portrait" role="img" aria-label="Cartoon Asian male AI engineer using a MacBook">
              <div className="halo-ring" />
              <div className="code-window window-left">
                <span />
                <span />
                <span />
              </div>
              <div className="code-window window-right">
                <span />
                <span />
                <span />
              </div>
              <div className="avatar-head">
                <div className="hair" />
                <div className="face">
                  <span className="eye left" />
                  <span className="eye right" />
                  <span className="smile" />
                </div>
              </div>
              <div className="avatar-body">
                <div className="hoodie" />
                <div className="laptop">
                  <span>AI TEST</span>
                </div>
              </div>
              <div className="desk-glow" />
            </div>
          </div>
          <div className="floating-panel panel-a">
            <span>Agent Eval</span>
            <strong>Tool Use: Valid</strong>
          </div>
          <div className="floating-panel panel-b">
            <span>Regression</span>
            <strong>CI Ready</strong>
          </div>
        </div>
      </section>

      <section className="metrics-strip" aria-label="Professional metrics">
        {metrics.map((metric) => (
          <Metric key={metric.label} {...metric} />
        ))}
      </section>

      <ResumeSection />

      <section id="skills" className="content-section skills-section">
        <Reveal>
          <p className="section-kicker">Skills Matrix</p>
          <h2>Core testing capabilities behind the resume.</h2>
        </Reveal>
        <div className="skills-grid">
          {skills.map((skill, index) => (
            <SkillCard key={skill.name} skill={skill} index={index} />
          ))}
        </div>
      </section>

      <section id="about" className="content-section about-section">
        <Reveal>
          <p className="section-kicker">Profile</p>
          <h2>From product testing execution to AI-native quality engineering.</h2>
        </Reveal>
        <div className="about-grid">
          <Reveal className="about-card">
            <p>
              Shutan Ye is a Software Test Engineer focused on turning product uncertainty into observable, repeatable,
              and explainable quality signals. The current career direction is clear: move beyond traditional QA into AI
              Agent Test Development and Test Engineering.
            </p>
          </Reveal>
          <Reveal className="about-card accent" delay={120}>
            <p>
              The site positions testing as an engineering craft: automation for speed, API validation for precision,
              CI for visibility, and agent evaluation for the next generation of software reliability.
            </p>
          </Reveal>
        </div>

        <div className="timeline" aria-label="Career growth timeline">
          {timeline.map((item, index) => (
            <Reveal key={item.title} className="timeline-item" delay={index * 90}>
              <div className="timeline-node" aria-hidden="true" />
              <div className="timeline-card">
                <span>{item.phase}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="contact" className="contact-section">
        <Reveal>
          <div className="contact-card">
            <div>
              <p className="section-kicker">Contact</p>
              <h2>Open to AI Agent testing and test engineering opportunities.</h2>
              <p>
                Reach out for roles, collaborations, or projects around automation testing, API quality, and AI agent
                evaluation.
              </p>
            </div>
            <a className="button primary large" href="mailto:306888470@qq.com" style={{ "--delay": "0ms" } as CSSProperties}>
              306888470@qq.com <PlayCircle size={18} aria-hidden="true" />
            </a>
          </div>
        </Reveal>
      </section>
    </main>
  );
}
