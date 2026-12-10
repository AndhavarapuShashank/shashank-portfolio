import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowDown, ArrowRight, ArrowUp, ArrowUpRight, BrainCircuit, Code2, Github,
  Linkedin, Mail, Menu, Sparkles, Terminal, Workflow, X, ExternalLink,
  GraduationCap, Cpu, Layers3, WandSparkles
} from "lucide-react";
import "./style.css";

const profile = {
  fullName: "Andhavarapu Shashank",
  email: "shashank.andhavarapu@gmail.com",
  github: "https://github.com/AndhavarapuShashank",
  linkedin: "https://www.linkedin.com/in/andhavarapu-shashank-004b63306/",
  resume: `${import.meta.env.BASE_URL}Andhavarapu_Shashank_Resume.pdf`,
};

const skills = [
  { title: "Programming", items: ["Python", "Java", "JavaScript"] },
  { title: "Frontend & Backend", items: ["React", "Vite", "Node.js", "Express.js"] },
  { title: "AI & Machine Learning", items: ["Prompt Engineering", "LLM APIs", "DeepONet", "PyTorch"] },
  { title: "Tools & Workflow", items: ["Git", "GitHub", "VS Code", "AI-assisted debugging"] },
];

const projects = [
  {
    number: "01",
    title: "AI Image Enhancement with DeepONet + KKT",
    category: "AI / MACHINE LEARNING",
    description: "A synthetic-image enhancement project combining DeepONet-based reconstruction with an active-set Newton–KKT refinement step. Includes denoising and super-resolution experiments.",
    tags: ["Python", "PyTorch", "DeepONet", "Newton–KKT", "Streamlit"],
    icon: BrainCircuit,
    status: "Academic project",
  },
  {
    number: "02",
    title: "Multi-AI Comparator",
    category: "FULL-STACK / LLM INTEGRATION",
    description: "A web application designed to compare responses from multiple AI providers through a single interface, using parallel API requests and handling individual provider failures.",
    tags: ["React", "Vite", "Express.js", "LLM APIs", "JavaScript"],
    icon: Layers3,
    status: "Personal project",
  },
];

const workflow = [
  ["01", "Understand the problem", "Break a task into smaller requirements and identify where AI can help."],
  ["02", "Use AI with clear context", "Write focused prompts, provide relevant code or constraints, and iterate on the output."],
  ["03", "Build and integrate", "Use AI assistance alongside programming fundamentals to implement the solution."],
  ["04", "Verify before shipping", "Run the code, test edge cases, debug issues, and review generated output instead of trusting it blindly."],
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [roleIndex, setRoleIndex] = useState(0);
  const [flippedProjects, setFlippedProjects] = useState({});
  const roles = ["AI-Enabled Developer", "Software Developer", "Machine Learning Enthusiast"];

  useEffect(() => {
    const timer = window.setInterval(() => {
      setRoleIndex((current) => (current + 1) % roles.length);
    }, 2600);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (
      !window.matchMedia("(hover: hover) and (pointer: fine)").matches ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) return;

    const root = document.documentElement;
    let pointerX = 0;
    let pointerY = 0;
    let trailX = 0;
    let trailY = 0;
    let tailX = 0;
    let tailY = 0;
    let hasMoved = false;
    let animationFrame = 0;

    const animateTrail = () => {
      trailX += (pointerX - trailX) * 0.14;
      trailY += (pointerY - trailY) * 0.14;
      tailX += (trailX - tailX) * 0.08;
      tailY += (trailY - tailY) * 0.08;

      root.style.setProperty("--trail-x", `${trailX}px`);
      root.style.setProperty("--trail-y", `${trailY}px`);
      root.style.setProperty("--tail-x", `${tailX}px`);
      root.style.setProperty("--tail-y", `${tailY}px`);

      const trailSettled = Math.abs(pointerX - trailX) < 0.1 && Math.abs(pointerY - trailY) < 0.1;
      const tailSettled = Math.abs(trailX - tailX) < 0.1 && Math.abs(trailY - tailY) < 0.1;

      if (trailSettled && tailSettled) {
        trailX = pointerX;
        trailY = pointerY;
        tailX = pointerX;
        tailY = pointerY;
        animationFrame = 0;
        return;
      }

      animationFrame = window.requestAnimationFrame(animateTrail);
    };

    const handlePointerMove = (event) => {
      pointerX = event.clientX;
      pointerY = event.clientY;
      root.style.setProperty("--pointer-x", `${pointerX}px`);
      root.style.setProperty("--pointer-y", `${pointerY}px`);

      if (!hasMoved) {
        trailX = pointerX;
        trailY = pointerY;
        tailX = pointerX;
        tailY = pointerY;
        hasMoved = true;
      }

      if (!animationFrame) {
        animationFrame = window.requestAnimationFrame(animateTrail);
      }
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.cancelAnimationFrame(animationFrame);
    };
  }, []);

  useEffect(() => {
    let scrollTimeout;

    const handleScroll = () => {
      document.body.classList.add("is-scrolling");
      window.clearTimeout(scrollTimeout);
      scrollTimeout = window.setTimeout(() => {
        document.body.classList.remove("is-scrolling");
      }, 180);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.clearTimeout(scrollTimeout);
      document.body.classList.remove("is-scrolling");
    };
  }, []);

  useEffect(() => {
    const spacer = document.querySelector(".mobile-bottom-space");
    const contactSection = document.querySelector("#contact");
    const footer = document.querySelector(".site-footer");

    const updateSpacerHeight = () => {
      const isPhone = window.matchMedia("(max-width: 620px)").matches;
      const viewportHeight = document.documentElement.clientHeight;
      const contactHeight = contactSection.getBoundingClientRect().height;

      if (!isPhone || contactHeight > viewportHeight * 0.6) {
        spacer.style.removeProperty("height");
        spacer.style.display = isPhone ? "none" : "";
        return;
      }

      spacer.style.removeProperty("display");
      const contentHeight = footer.getBoundingClientRect().bottom - contactSection.getBoundingClientRect().top - spacer.getBoundingClientRect().height;
      spacer.style.height = `${Math.max(0, viewportHeight - contentHeight)}px`;
    };

    updateSpacerHeight();
    window.addEventListener("resize", updateSpacerHeight);
    return () => window.removeEventListener("resize", updateSpacerHeight);
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const elements = Array.from(document.querySelectorAll(
      ".hero-copy, .hero-visual, .hero .scroll-cue, .section-heading, .about-text, .education-card, .workflow-card, .ai-tools-strip, .skill-card, .skills-note, .project-card, .project-footnote, .learning-card, .contact-section > *"
    ));
    const sections = Array.from(document.querySelectorAll("main > section"));
    const targets = elements.map((element) => ({
      element,
      sectionIndex: sections.indexOf(element.closest("main > section")),
      offsetX: (Math.random() - 0.5) * 140,
      offsetY: (Math.random() - 0.5) * 140,
      rotation: (Math.random() - 0.5) * 44,
      previousX: 0,
      previousY: 0,
    }));

    let animationFrame = 0;
    let hasScrolled = false;
    const updateScatter = () => {
      animationFrame = 0;
      const centerX = window.innerWidth / 2;
      const centerY = window.innerHeight / 2;
      const scatterStart = window.innerHeight * 0.16;
      const scatterRange = window.innerHeight * 0.42;
      let activeSectionIndex = 0;
      let closestSectionDistance = Infinity;

      sections.forEach((section, index) => {
        const bounds = section.getBoundingClientRect();
        const distance = centerY < bounds.top
          ? bounds.top - centerY
          : centerY > bounds.bottom
            ? centerY - bounds.bottom
            : 0;

        if (distance < closestSectionDistance) {
          closestSectionDistance = distance;
          activeSectionIndex = index;
        }
      });

      targets.forEach((target, index) => {
        const { element, sectionIndex, offsetX, offsetY, rotation } = target;
        const bounds = element.getBoundingClientRect();
        const deltaX = bounds.left + bounds.width / 2 - centerX - target.previousX;
        const deltaY = bounds.top + bounds.height / 2 - centerY - target.previousY;
        const directionDistance = Math.hypot(deltaX, deltaY);
        const distanceFromCenter = Math.max(0, centerY - (bounds.top + bounds.height / 2 - target.previousY));
        const progress = sectionIndex < activeSectionIndex
          ? Math.max(0, Math.min(1, (distanceFromCenter - scatterStart) / scatterRange))
          : 0;
        const directionX = directionDistance ? deltaX / directionDistance : Math.cos(index);
        const directionY = directionDistance ? deltaY / directionDistance : Math.sin(index);
        const translateX = (directionX * 150 + offsetX) * progress;
        const translateY = (directionY * 150 + offsetY) * progress;

        element.style.translate = `${translateX}px ${translateY}px`;
        element.style.rotate = `${rotation * progress}deg`;
        element.style.scale = String(1 - progress * 0.28);
        element.style.opacity = String(1 - progress);
        target.previousX = translateX;
        target.previousY = translateY;
      });
    };

    const requestScatterUpdate = () => {
      if (!animationFrame) {
        animationFrame = window.requestAnimationFrame(updateScatter);
      }
    };

    const handleScroll = () => {
      hasScrolled = true;
      requestScatterUpdate();
    };
    const handleResize = () => {
      if (hasScrolled) requestScatterUpdate();
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
      window.cancelAnimationFrame(animationFrame);
      targets.forEach(({ element }) => {
        element.style.removeProperty("translate");
        element.style.removeProperty("rotate");
        element.style.removeProperty("scale");
        element.style.removeProperty("opacity");
      });
    };
  }, []);

  useEffect(() => {
    const targets = document.querySelectorAll(
      ".section-block, .workflow-card, .skill-card, .project-card, .education-card, .learning-card"
    );
    targets.forEach((element) => element.classList.add("reveal"));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -35px 0px" }
    );
    targets.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  const closeMenu = () => setMenuOpen(false);

  const handleCardPointerMove = (event) => {
    if (
      event.pointerType === "touch" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) return;

    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width;
    const y = (event.clientY - bounds.top) / bounds.height;
    event.currentTarget.style.setProperty("--card-tilt-x", `${(0.5 - y) * 8}deg`);
    event.currentTarget.style.setProperty("--card-tilt-y", `${(x - 0.5) * 10}deg`);
    event.currentTarget.style.setProperty("--card-shine-x", `${x * 100}%`);
    event.currentTarget.style.setProperty("--card-shine-y", `${y * 100}%`);
  };

  const resetCardPointer = (event) => {
    event.currentTarget.style.removeProperty("--card-tilt-x");
    event.currentTarget.style.removeProperty("--card-tilt-y");
    event.currentTarget.style.removeProperty("--card-shine-x");
    event.currentTarget.style.removeProperty("--card-shine-y");
  };

  const nav = [
    ["About", "#about"], ["AI workflow", "#workflow"], ["Skills", "#skills"],
    ["Projects", "#projects"], ["Contact", "#contact"]
  ];

  return (
    <>
    <div className="app-shell">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <header className="site-header">
        <a className="brand" href="#home" onClick={closeMenu}><span className="brand-mark"><img src={`${import.meta.env.BASE_URL}favicon.png`} alt="" /></span> SHASHANK<span className="brand-muted">/DEV</span></a>
        <button className="mobile-menu" type="button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation" aria-expanded={menuOpen} aria-controls="site-navigation">{menuOpen ? <X /> : <Menu />}</button>
        <nav id="site-navigation" className={menuOpen ? "nav-links open" : "nav-links"}>
          {nav.map(([label, href]) => <a key={label} href={href} onClick={closeMenu}>{label}</a>)}
          <a className="nav-cta" href={`mailto:${profile.email}`} onClick={closeMenu}>Let's talk <ArrowUpRight size={15} /></a>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="eyebrow"><span className="status-dot" /> OPEN TO INTERNSHIP & FRESHER OPPORTUNITIES</div>
            <div className="role-switch"><span className="role-switch-mark">✳</span><span key={roleIndex} className="role-switch-text">{roles[roleIndex]}</span><span className="role-caret">_</span></div>
            <h1>Building smarter<br />solutions with <span className="gradient-text">Code & AI.</span></h1>
            <p className="hero-lead">Hi, I'm <strong>{profile.fullName}</strong> — a Computer Science undergraduate interested in software development, AI-powered applications, and intelligent automation.</p>
            <p className="hero-sub">I use AI as a practical engineering tool: to explore ideas, accelerate development, debug thoughtfully, and build solutions that I can test and explain.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">Explore my work <ArrowRight size={17} /></a>
              {profile.resume && <a className="button button-ghost" href={profile.resume} target="_blank" rel="noreferrer">View resume <ArrowUpRight size={16} /></a>}
            </div>
            <div className="hero-socials">
              <a href={profile.github} target="_blank" rel="noreferrer"><Github size={17} /> GitHub</a>
              {profile.linkedin && <a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17} /> LinkedIn</a>}
              {profile.email && <a href={`mailto:${profile.email}`}><Mail size={17} /> Email</a>}
            </div>
          </div>
          <div className="hero-visual">
            <div className="visual-topline"><span>DEVELOPER_PROFILE.exe</span><span className="window-dots">● ● ●</span></div>
            <div className="code-card" onPointerMove={handleCardPointerMove} onPointerLeave={resetCardPointer}>
              <div className="code-line"><span className="line-no">01</span><span className="code-purple">const</span> developer = {"{"}</div>
              <div className="code-line indent"><span className="line-no">02</span> name: <span className="code-green">"Shashank"</span>,</div>
              <div className="code-line indent"><span className="line-no">03</span> focus: [</div>
              <div className="code-line indent2"><span className="line-no">04</span><span className="code-green">"Software Development"</span>,</div>
              <div className="code-line indent2"><span className="line-no">05</span><span className="code-green">"AI & LLM Applications"</span>,</div>
              <div className="code-line indent2"><span className="line-no">06</span><span className="code-green">"Intelligent Automation"</span></div>
              <div className="code-line indent"><span className="line-no">07</span> ],</div>
              <div className="code-line indent"><span className="line-no">08</span> mindset: <span className="code-orange">"Build. Test. Improve."</span></div>
              <div className="code-line"><span className="line-no">09</span>{"}"};</div>
              <div className="terminal-line"><span>➜</span> ready_to_build<span className="cursor">▋</span></div>
            </div>
            <div className="floating-chip chip-ai"><Sparkles size={15} /> AI-assisted workflow</div>
            <div className="floating-chip chip-code"><Code2 size={15} /> Developer mindset</div>
            <div className="hero-orbit"><div className="orbit-core"><BrainCircuit size={36} /></div></div>
          </div>
          <a className="scroll-cue" href="#about"><ArrowDown size={15} /> SCROLL TO EXPLORE</a>
        </section>

        <section className="section-wrap section-block" id="about">
          <div className="section-heading"><span className="section-index">01 / ABOUT</span><h2>A developer who uses <span className="gradient-text">AI with intent.</span></h2></div>
          <div className="about-grid">
            <div className="about-text">
              <p className="large-copy">I'm a B.Tech Computer Science student at <strong>IIIT Sri City</strong>, graduating in 2027.</p>
              <p>I'm interested in building useful software and exploring how AI can make development workflows more effective. I work with AI tools to support research, coding, debugging, and iteration — while keeping testing and understanding part of the process.</p>
              <p>I'm currently strengthening my software engineering foundations and building practical projects across web development and machine learning.</p>
            </div>
            <div className="education-card">
              <div className="card-icon"><GraduationCap size={22} /></div>
              <span className="mini-label">EDUCATION</span>
              <h3>B.Tech — Computer Science & Engineering</h3>
              <p>IIIT Sri City</p>
              <div className="education-bottom"><span>2023 — 2027</span><span className="education-dot">UNDERGRADUATE</span></div>
            </div>
          </div>
        </section>

        <section className="section-wrap section-block" id="workflow">
          <div className="section-heading"><span className="section-index">02 / AI WORKFLOW</span><h2>AI is my tool. <span className="gradient-text">Engineering is my responsibility.</span></h2><p className="section-description">I focus on using AI effectively — not just generating output, but guiding it, evaluating it, and taking responsibility for the final result.</p></div>
          <div className="workflow-grid">
            {workflow.map(([num, title, desc]) => <article className="workflow-card" key={num}><span className="workflow-number">{num}</span><div className="workflow-icon"><WandSparkles size={20} /></div><h3>{title}</h3><p>{desc}</p></article>)}
          </div>
          <div className="ai-tools-strip"><div><Sparkles size={18} /><strong>AI-ASSISTED DEVELOPMENT</strong></div><p>Prompt engineering · LLM-assisted coding · Debugging support · API integration · Workflow automation</p></div>
        </section>

        <section className="section-wrap section-block" id="skills">
          <div className="section-heading"><span className="section-index">03 / TOOLKIT</span><h2>Technologies I <span className="gradient-text">work with.</span></h2><p className="section-description">A growing toolkit across programming, web development, AI/ML, and developer productivity.</p></div>
          <div className="skills-grid">
            {skills.map((group, i) => <article className="skill-card" key={group.title}><div className="skill-card-top"><span>0{i + 1}</span>{i === 2 ? <BrainCircuit /> : i === 3 ? <Workflow /> : <Terminal />}</div><h3>{group.title}</h3><div className="skill-tags">{group.items.map(item => <span key={item}>{item}</span>)}</div></article>)}
          </div>
          <p className="skills-note">I keep expanding these skills through coursework, projects, and hands-on practice. I value being able to explain and validate the code I build.</p>
        </section>

        <section className="section-wrap section-block" id="projects">
          <div className="section-heading project-heading"><div><span className="section-index">04 / SELECTED WORK</span><h2>Projects that turn <span className="gradient-text">ideas into builds.</span></h2></div><span className="project-count">02 FEATURED PROJECTS</span></div>
          <div className="projects-list">
            {projects.map(project => {
              const Icon = project.icon;
              const isFlipped = Boolean(flippedProjects[project.number]);
              return <article
                className={`project-card${isFlipped ? " is-flipped" : ""}`}
                key={project.number}
                onClick={event => {
                  if (!event.target.closest("a, button")) {
                    setFlippedProjects(current => ({ ...current, [project.number]: !isFlipped }));
                  }
                }}
              >
                <div className="project-card-inner">
                  <div className="project-face project-front" aria-hidden={isFlipped}>
                    <div className="project-visual"><div className="project-visual-glow" /><Icon size={54} strokeWidth={1.15} /><span>{project.number}</span></div>
                    <div className="project-info">
                      <div className="project-meta"><span>{project.category}</span><span>{project.status}</span></div>
                      <h3>{project.title}</h3>
                      <span className="project-flip-hint">Click to explore details <ArrowRight size={14} /></span>
                    </div>
                  </div>
                  <div className="project-face project-back" id={`project-details-${project.number}`} aria-hidden={!isFlipped}>
                    <div className="project-meta"><span>{project.category}</span><span>{project.status}</span></div>
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>
                    <div className="project-tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
                    {project.link && <a className="text-link" href={project.link} target="_blank" rel="noreferrer" tabIndex={isFlipped ? 0 : -1}>View project <ExternalLink size={15} /></a>}
                  </div>
                  <button
                    className="project-card-toggle"
                    type="button"
                    onClick={event => {
                      event.stopPropagation();
                      setFlippedProjects(current => ({ ...current, [project.number]: !isFlipped }));
                    }}
                    aria-label={`${isFlipped ? "Show summary for" : "Show details for"} ${project.title}`}
                    aria-controls={`project-details-${project.number}`}
                    aria-pressed={isFlipped}
                  >
                    {isFlipped ? "Back to summary" : "View details"}
                  </button>
                </div>
              </article>;
            })}
          </div>
          <div className="project-footnote"><Cpu size={17} /><span>More projects and source-code links can be added as they are ready to share.</span></div>
        </section>

        <section className="section-wrap section-block" id="certifications">
          <div className="section-heading"><span className="section-index">05 / LEARNING</span><h2>Always learning. <span className="gradient-text">Always building.</span></h2></div>
          <div className="learning-card"><div className="learning-icon"><Sparkles size={24} /></div><div><span className="mini-label">CERTIFICATIONS & CONTINUOUS LEARNING</span><h3>Prompt Engineering — Coddy</h3><p>Completed prompt-engineering learning modules focused on communicating with AI systems and improving the quality of AI-assisted tasks.</p></div><span className="learning-status">COMPLETED</span></div>
        </section>

        <section className="section-wrap contact-section" id="contact">
          <span className="section-index">06 / CONTACT</span>
          <h2>Have an opportunity?<br /><span className="gradient-text">Let's build something.</span></h2>
          <p>I'm open to internships and entry-level opportunities where I can contribute, learn, and grow as a developer.</p>
          {profile.email && <a className="button button-primary contact-button" href={`mailto:${profile.email}`}>Get in touch <ArrowUpRight size={17} /></a>}
          <div className="contact-links">
            <a href={profile.github} target="_blank" rel="noreferrer"><Github size={17} /> GitHub</a>
            {profile.linkedin && <a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17} /> LinkedIn</a>}
            {profile.email && <a href={`mailto:${profile.email}`}><Mail size={17} /> {profile.email}</a>}
          </div>
        </section>
      </main>
      <div className="mobile-bottom-space" aria-hidden="true"><span className="mobile-bottom-shape" /></div>
      <footer className="site-footer"><a className="brand" href="#home"><span className="brand-mark"><img src={`${import.meta.env.BASE_URL}favicon.png`} alt="" /></span> SHASHANK<span className="brand-muted">/DEV</span></a><span>Designed & built with curiosity. © {new Date().getFullYear()} Shashank.</span></footer>
    </div>
    <a className="go-to-top" href="#home" aria-label="Go to top"><ArrowUp size={19} /></a>
    </>
  );
}

createRoot(document.getElementById("root")).render(<React.StrictMode><App /></React.StrictMode>);
