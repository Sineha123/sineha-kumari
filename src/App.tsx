const marqueeSkills = [
  "React", "Node.js", "FastAPI", "Python", "TypeScript", "LLM Integrations",
  "RAG", "n8n Automation", "MongoDB", "PostgreSQL", "REST APIs", "Tailwind CSS",
  "Express", "Groq AI", "Gemini", "Docker", "OpenCV", "WebSockets",
];

const stats = [
  { value: "6", label: "Featured projects" },
  { value: "4", label: "Internships & trainee roles" },
  { value: "2024 — Present", label: "Remote project work" },
  { value: "Jan 2027", label: "Expected graduation, BS Software Engineering" },
];

const services = [
  {
    numeral: "I",
    title: "Full-Stack Web Applications",
    text: "Complete web products from interface to database — responsive React frontends with Node.js or FastAPI backends, authentication, and clean, maintainable code.",
    tags: ["React", "Node.js", "FastAPI", "TypeScript"],
  },
  {
    numeral: "II",
    title: "AI & Automation",
    text: "Practical AI features that save real time — LLM chatbots, retrieval-augmented answers over your own documents, and n8n workflows that connect your tools.",
    tags: ["LLM APIs", "RAG", "n8n", "Groq", "Gemini"],
  },
  {
    numeral: "III",
    title: "APIs, Dashboards & Data",
    text: "REST APIs, admin dashboards, and data views that stay fast and readable — designed around the people who use them every day.",
    tags: ["REST APIs", "MongoDB", "PostgreSQL", "MySQL"],
  },
];

const skillGroups = [
  { title: "Frontend", skills: ["React", "TypeScript", "JavaScript", "Tailwind CSS", "Vite", "HTML & CSS", "Bootstrap", "Monaco Editor"] },
  { title: "Backend & APIs", skills: ["Node.js", "Express", "FastAPI", "Python", "PHP", "Java", "REST APIs", "WebSockets / Socket.IO"] },
  { title: "Databases", skills: ["MongoDB", "MySQL", "PostgreSQL", "SQLite", "SQL"] },
  { title: "AI & Automation", skills: ["LLM Integrations", "RAG", "n8n", "Groq AI", "Gemini", "Browser Automation", "OpenCV", "Pandas", "NumPy"] },
  { title: "Tools & Testing", skills: ["Git & GitHub", "Docker", "Playwright", "Selenium"] },
];

const projects = [
  {
    title: "NVIAM Pulse",
    text: "A real-time, dashboard-style web application with live-updating data views and a clean, responsive interface.",
    tags: ["React", "Node.js", "WebSockets", "MongoDB"],
  },
  {
    title: "Hyderabad Citizen Echo",
    text: "A civic-tech web platform for Hyderabad where citizens can raise local issues and share feedback with their community.",
    tags: ["React", "Express", "MongoDB", "REST APIs"],
  },
  {
    title: "NVIAM Code",
    text: "A browser-based code editor experience with syntax-aware editing, built around the Monaco Editor used by VS Code.",
    tags: ["React", "Monaco Editor", "JavaScript"],
  },
  {
    title: "AI-Vision Proctor",
    text: "Computer-vision assisted online proctoring that uses camera-based checks to support fair, monitored assessments.",
    tags: ["Python", "OpenCV", "FastAPI"],
  },
  {
    title: "AI Code Optimizer",
    text: "An AI assistant that reviews code and suggests cleaner, more efficient ways to write it, with explanations a developer can act on.",
    tags: ["Python", "FastAPI", "LLM APIs", "React"],
  },
  {
    title: "MindScribe",
    text: "An AI-assisted notes and writing tool that helps turn rough thoughts into structured, readable text.",
    tags: ["React", "Node.js", "LLM APIs"],
  },
];

const experience = [
  {
    role: "Data Analyst & AI Solutions Intern",
    org: "RadixTech — Hyderabad, on-site",
    period: "Jun — Jul 2026",
    text: "Worked with data analysis and AI solution prototypes, turning raw data into clear, decision-ready views.",
  },
  {
    role: "Artificial Intelligence Intern",
    org: "DecodeLabs — Remote",
    period: "May — Jun 2026",
    text: "Built and evaluated AI features and automation workflows, with a focus on practical LLM integration.",
  },
  {
    role: "Web Development Intern",
    org: "GAO Tek Inc. — Remote",
    period: "Feb — May 2026",
    text: "Developed and maintained web pages and components in a remote, international team setting.",
  },
  {
    role: "Web Developer Trainee",
    org: "iTeck Solution — On-site",
    period: "Jan — May 2024",
    text: "Built modular, responsive HTML, CSS, and JavaScript components within a standardised design system.",
  },
  {
    role: "Remote Project Work",
    org: "Independent — Remote",
    period: "2024 — Present",
    text: "Full-stack web and AI/automation project work for remote clients.",
  },
];

const certifications = [
  "Prompt Engineering — AI Certification, 2025",
  "Google AI Essentials, 2025",
  "How to Make AI Agents, 2026",
  "Web Development & Designing — NAVTTC, 2024 · Best Performance Award",
  "Python Programming and Web Designing — Digital Sindh Institute, 2023",
  "Winner — Output Prediction Game Competition, 2025",
  "Participant — Tensor AI Hackathon, IEEE SZABIST, 2025",
];

function SectionHead(props: { id: string; num: string; eyebrow: string; title: string; sub?: string }) {
  return (
    <div className="sk-head">
      <p className="sk-eyebrow">
        <span className="sk-head-num">{props.num}</span>
        <span className="sk-rule" aria-hidden="true" />
        {props.eyebrow}
      </p>
      <h2 className="sk-h2" id={props.id}>{props.title}</h2>
      {props.sub ? <p className="sk-head-sub">{props.sub}</p> : null}
    </div>
  );
}

export default function App() {
  return (
    <div className="sk-page">
      <style>{styles}</style>

      <div className="sk-orbs" aria-hidden="true">
        <span className="sk-orb sk-orb-a" />
        <span className="sk-orb sk-orb-b" />
        <span className="sk-orb sk-orb-c" />
      </div>

      <header className="sk-nav-wrap">
        <nav className="sk-nav" aria-label="Primary">
          <a className="sk-brand" href="#top" aria-label="Sineha Kumari — home">
            <span className="sk-monogram" aria-hidden="true"><span>SK</span></span>
            <span className="sk-brand-text">
              Sineha Kumari
              <small>Software Engineer</small>
            </span>
          </a>
          <div className="sk-nav-links">
            <a href="#about">About</a>
            <a href="#services">Services</a>
            <a href="#skills">Skills</a>
            <a href="#projects">Projects</a>
            <a href="#experience">Experience</a>
            <a href="#contact">Contact</a>
          </div>
          <a className="sk-btn sk-btn-dark sk-nav-cta" href="mailto:sneharani817@gmail.com">Email Me</a>
        </nav>
      </header>

      <main id="top" className="sk-main">
        {/* ---------- HERO ---------- */}
        <section className="sk-hero" aria-label="Introduction">
          <div className="sk-hero-copy sk-fade" style={{ animationDelay: "0.05s" }}>
            <p className="sk-badge">
              <span className="sk-dot" aria-hidden="true" />
              Open to Remote Roles · Hyderabad, Pakistan
            </p>
            <h1 className="sk-h1">
              Sineha Kumari
              <span className="sk-h1-italic">Software Engineer</span>
            </h1>
            <p className="sk-hero-role">Full-Stack Developer &nbsp;·&nbsp; AI &amp; Automation</p>
            <div className="sk-ornament" aria-hidden="true">
              <span className="sk-orn-line" />
              <span className="sk-diamond" />
              <span className="sk-orn-line" />
            </div>
            <p className="sk-hero-text">
              I build elegant full-stack web applications and practical AI tools —
              React, Node.js, and FastAPI on the surface, LLM integrations, RAG, and
              automation underneath. Final-year Software Engineering student at
              SZABIST University, expected January 2027.
            </p>
            <div className="sk-hero-actions">
              <a className="sk-btn sk-btn-dark" href="#projects">View Projects</a>
              <a className="sk-btn sk-btn-glass" href="https://github.com/Sineha123" target="_blank" rel="noreferrer">GitHub</a>
              <a className="sk-btn sk-btn-glass" href="https://www.linkedin.com/in/sineha-kumari-050a63265" target="_blank" rel="noreferrer">LinkedIn</a>
              <a className="sk-btn sk-btn-glass" href="mailto:sneharani817@gmail.com">Email</a>
            </div>
          </div>

          <div className="sk-hero-visual sk-fade" style={{ animationDelay: "0.18s" }}>
            <div className="sk-arch">
              <img src="/profile.jpg" alt="Portrait of Sineha Kumari at the SZABIST Career Fair" />
            </div>
            <img
              className="sk-idcard"
              src="/id-card.png"
              alt="Hanging ID card for Sineha Kumari, Software Engineer, SZABIST University, open to remote roles"
            />
            <div className="sk-hero-chip" aria-hidden="true">
              <span className="sk-diamond sk-diamond-sm" />
              React · Node.js · FastAPI · AI
            </div>
          </div>
        </section>

        {/* ---------- MARQUEE ---------- */}
        <div className="sk-marquee" aria-hidden="true">
          <div className="sk-marquee-track">
            {[0, 1].map((copy) => (
              <span className="sk-marquee-set" key={copy}>
                {marqueeSkills.map((skill) => (
                  <span className="sk-marquee-item" key={copy + skill}>
                    {skill}
                    <span className="sk-diamond sk-diamond-sm sk-diamond-light" />
                  </span>
                ))}
              </span>
            ))}
          </div>
        </div>

        {/* ---------- STATS ---------- */}
        <section className="sk-stats" aria-label="Highlights">
          {stats.map((stat) => (
            <article className="sk-card sk-stat" key={stat.label}>
              <p className="sk-stat-value">{stat.value}</p>
              <p className="sk-stat-label">{stat.label}</p>
            </article>
          ))}
        </section>

        {/* ---------- ABOUT ---------- */}
        <section id="about" className="sk-section" aria-labelledby="about-title">
          <SectionHead id="about-title" num="01" eyebrow="About" title="A builder with a craftsman's eye" />
          <div className="sk-about-grid">
            <div className="sk-card sk-about-main">
              <p>
                I am a final-year BS Software Engineering student at SZABIST University,
                Hyderabad, graduating in January 2027 — with hands-on experience building
                full-stack web applications and AI-powered tools through internships and
                projects.
              </p>
              <p>
                My work sits where clean engineering meets thoughtful design: React
                interfaces that feel effortless, Node.js and FastAPI services that stay
                reliable, and AI features — chatbots, retrieval over documents, automated
                workflows — that solve a real problem instead of decorating a demo.
              </p>
              <p>
                Alongside my studies I have done remote project work since 2024, and I am
                now looking for a junior software, full-stack, or AI-automation role —
                remote, or on-site in Hyderabad — where I can keep shipping and keep learning.
              </p>
            </div>
            <aside className="sk-card sk-facts" aria-label="Quick facts">
              <h3 className="sk-facts-title">Quick Facts</h3>
              <dl>
                <div><dt>Location</dt><dd>Hyderabad, Sindh, Pakistan</dd></div>
                <div><dt>Education</dt><dd>BS Software Engineering, SZABIST — expected Jan 2027</dd></div>
                <div><dt>Focus</dt><dd>Full-stack development · AI &amp; automation</dd></div>
                <div><dt>Availability</dt><dd>Remote roles &amp; paid internships; on-site in Hyderabad</dd></div>
                <div><dt>Email</dt><dd><a href="mailto:sneharani817@gmail.com">sneharani817@gmail.com</a></dd></div>
              </dl>
            </aside>
          </div>
        </section>

        {/* ---------- SERVICES ---------- */}
        <section id="services" className="sk-section" aria-labelledby="services-title">
          <SectionHead
            id="services-title"
            num="02"
            eyebrow="What I Build"
            title="Services"
            sub="Three ways I can help a team or a client — each delivered with the same care for detail you see on this page."
          />
          <div className="sk-grid-3">
            {services.map((service) => (
              <article className="sk-card sk-service" key={service.title}>
                <p className="sk-numeral" aria-hidden="true">{service.numeral}</p>
                <h3>{service.title}</h3>
                <p>{service.text}</p>
                <ul className="sk-tags">
                  {service.tags.map((tag) => <li key={tag}>{tag}</li>)}
                </ul>
              </article>
            ))}
          </div>
        </section>

        {/* ---------- SKILLS ---------- */}
        <section id="skills" className="sk-section" aria-labelledby="skills-title">
          <SectionHead id="skills-title" num="03" eyebrow="Toolbox" title="Skills" />
          <div className="sk-skills-grid">
            {skillGroups.map((group) => (
              <article className="sk-card sk-skill-group" key={group.title}>
                <h3>{group.title}</h3>
                <ul className="sk-tags">
                  {group.skills.map((skill) => <li key={skill}>{skill}</li>)}
                </ul>
              </article>
            ))}
          </div>
        </section>

        {/* ---------- PROJECTS ---------- */}
        <section id="projects" className="sk-section" aria-labelledby="projects-title">
          <SectionHead
            id="projects-title"
            num="04"
            eyebrow="Selected Work"
            title="Featured Projects"
            sub="Six projects from my resume — full-stack products, AI tools, and computer-vision work."
          />
          <div className="sk-grid-3">
            {projects.map((project, index) => (
              <article className="sk-card sk-project" key={project.title}>
                <p className="sk-project-num" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h3>{project.title}</h3>
                <p>{project.text}</p>
                <ul className="sk-tags">
                  {project.tags.map((tag) => <li key={tag}>{tag}</li>)}
                </ul>
              </article>
            ))}
          </div>
          <p className="sk-section-note">
            More code and experiments live on{" "}
            <a href="https://github.com/Sineha123" target="_blank" rel="noreferrer">github.com/Sineha123</a>.
          </p>
        </section>

        {/* ---------- EXPERIENCE ---------- */}
        <section id="experience" className="sk-section" aria-labelledby="experience-title">
          <SectionHead id="experience-title" num="05" eyebrow="Journey" title="Experience" />
          <ol className="sk-timeline">
            {experience.map((item) => (
              <li className="sk-timeline-item" key={item.role + item.period}>
                <span className="sk-timeline-dot" aria-hidden="true" />
                <article className="sk-card sk-exp">
                  <div className="sk-exp-top">
                    <h3>{item.role}</h3>
                    <p className="sk-exp-period">{item.period}</p>
                  </div>
                  <p className="sk-exp-org">{item.org}</p>
                  <p>{item.text}</p>
                </article>
              </li>
            ))}
          </ol>
        </section>

        {/* ---------- CERTIFICATIONS & EDUCATION ---------- */}
        <section id="credentials" className="sk-section" aria-labelledby="credentials-title">
          <SectionHead id="credentials-title" num="06" eyebrow="Credentials" title="Certifications, Achievements & Education" />
          <div className="sk-cred-grid">
            <article className="sk-card sk-cred">
              <h3>Certifications &amp; Achievements</h3>
              <ul className="sk-cred-list">
                {certifications.map((cert) => (
                  <li key={cert}>
                    <span className="sk-diamond sk-diamond-sm" aria-hidden="true" />
                    {cert}
                  </li>
                ))}
              </ul>
            </article>
            <article className="sk-card sk-cred sk-edu">
              <h3>Education</h3>
              <p className="sk-edu-degree">BS Software Engineering</p>
              <p>SZABIST University, Hyderabad</p>
              <p className="sk-muted">Expected January 2027</p>
              <div className="sk-ornament sk-ornament-left" aria-hidden="true">
                <span className="sk-orn-line" />
                <span className="sk-diamond" />
                <span className="sk-orn-line" />
              </div>
              <p className="sk-edu-degree">Pre-Engineering</p>
              <p>Degree Girls College</p>
              <p className="sk-muted">2022</p>
            </article>
          </div>
        </section>

        {/* ---------- CONTACT ---------- */}
        <section id="contact" className="sk-section" aria-labelledby="contact-title">
          <div className="sk-contact">
            <p className="sk-eyebrow sk-eyebrow-light">
              <span className="sk-head-num">07</span>
              <span className="sk-rule" aria-hidden="true" />
              Open to Work
            </p>
            <h2 className="sk-contact-title" id="contact-title">
              Let&apos;s build something
              <span>worth remembering.</span>
            </h2>
            <p className="sk-contact-text">
              I am open to junior software, full-stack, and AI-automation roles, as well as
              paid internships — remote, or on-site in Hyderabad, Pakistan. If you are
              hiring, or have a project that needs a careful builder, my inbox is open.
            </p>
            <ul className="sk-rate-pills" aria-label="Expected compensation">
              <li>Pakistan roles · PKR 70,000–100,000 / month, negotiable</li>
              <li>Remote contract · USD 8–12 / hour</li>
            </ul>
            <div className="sk-contact-actions">
              <a className="sk-btn sk-btn-light" href="mailto:sneharani817@gmail.com">sneharani817@gmail.com</a>
              <a className="sk-btn sk-btn-outline-light" href="https://github.com/Sineha123" target="_blank" rel="noreferrer">GitHub</a>
              <a className="sk-btn sk-btn-outline-light" href="https://www.linkedin.com/in/sineha-kumari-050a63265" target="_blank" rel="noreferrer">LinkedIn</a>
            </div>
          </div>
        </section>
      </main>

      <footer className="sk-footer">
        <span className="sk-diamond" aria-hidden="true" />
        <p>
          Sineha Kumari · Software Engineer — Full-Stack · AI &amp; Automation ·
          Hyderabad, Pakistan
        </p>
        <p className="sk-muted">
          <a href="mailto:sneharani817@gmail.com">sneharani817@gmail.com</a>
          {"  ·  "}
          <a href="https://github.com/Sineha123" target="_blank" rel="noreferrer">github.com/Sineha123</a>
        </p>
      </footer>
    </div>
  );
}

const styles = `
  :root {
    --sk-pearl: #0e1013;
    --sk-ivory: #14171c;
    --sk-charcoal: #f4f5f7;
    --sk-charcoal-soft: #c3c9d2;
    --sk-muted: #9aa3ae;
    --sk-silver: #8b939f;
    --sk-silver-light: #d7dce3;
    --sk-gold: #c9a86a;
    --sk-gold-soft: rgba(201,168,106,0.55);
    --sk-serif: Georgia, "Playfair Display", "Times New Roman", serif;
    --sk-sans: Inter, system-ui, -apple-system, "Segoe UI", sans-serif;
  }
  html { scroll-behavior: smooth; }
  body {
    background: var(--sk-pearl) !important;
    color: var(--sk-charcoal) !important;
    font-family: var(--sk-sans);
    margin: 0;
  }
  ::selection { background: var(--sk-gold); color: #111318; }
  ::-webkit-scrollbar { width: 10px; }
  ::-webkit-scrollbar-track { background: #0b0d10; }
  ::-webkit-scrollbar-thumb { background: #2c313a; border-radius: 999px; border: 2px solid #0b0d10; }
  ::-webkit-scrollbar-thumb:hover { background: #454c58; }
  .sk-page {
    position: relative;
    min-height: 100vh;
    overflow-x: clip;
    background:
      radial-gradient(1100px 520px at 85% -5%, rgba(255,255,255,0.13), rgba(255,255,255,0) 60%),
      radial-gradient(900px 600px at -10% 22%, rgba(201,168,106,0.06), rgba(201,168,106,0) 55%),
      radial-gradient(1000px 700px at 50% 115%, rgba(255,255,255,0.07), rgba(255,255,255,0) 60%),
      linear-gradient(180deg, #14171c 0%, #0e1013 42%, #0b0d10 100%);
  }
  .sk-page::before {
    content: "";
    position: absolute; inset: 0;
    background-image:
      linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px),
      linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px);
    background-size: 72px 72px;
    mask-image: linear-gradient(180deg, rgba(0,0,0,0.7), rgba(0,0,0,0) 640px);
    pointer-events: none;
  }
  .sk-orbs { position: absolute; inset: 0; overflow: hidden; pointer-events: none; }
  .sk-orb { position: absolute; border-radius: 50%; filter: blur(60px); }
  .sk-orb-a { width: 520px; height: 520px; right: -140px; top: -160px; background: rgba(255,255,255,0.15); }
  .sk-orb-b { width: 420px; height: 420px; left: -160px; top: 520px; background: rgba(201,168,106,0.08); }
  .sk-orb-c { width: 460px; height: 460px; right: -180px; top: 2100px; background: rgba(255,255,255,0.10); }

  .sk-main, .sk-footer { position: relative; z-index: 1; }
  .sk-main { width: min(1180px, calc(100% - 40px)); margin: 0 auto; }

  /* ---------- nav ---------- */
  .sk-nav-wrap { position: sticky; top: 14px; z-index: 50; width: min(1180px, calc(100% - 40px)); margin: 14px auto 0; }
  .sk-nav {
    display: flex; align-items: center; justify-content: space-between; gap: 20px;
    padding: 12px 18px; border-radius: 999px;
    background: rgba(20,23,28,0.55);
    border: 1px solid rgba(255,255,255,0.13);
    box-shadow: 0 18px 44px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.14);
    backdrop-filter: blur(18px) saturate(1.15);
    -webkit-backdrop-filter: blur(18px) saturate(1.15);
  }
  .sk-brand { display: flex; align-items: center; gap: 16px; text-decoration: none; color: var(--sk-charcoal); }
  .sk-monogram {
    display: grid; place-items: center; width: 40px; height: 40px; flex: none;
    font-family: var(--sk-serif); font-size: 15px; letter-spacing: 0.04em; color: #fff;
    background: linear-gradient(145deg, #2c313a, #14171c);
    border: 1px solid var(--sk-gold-soft);
    border-radius: 11px; transform: rotate(45deg);
    box-shadow: 0 10px 22px rgba(0,0,0,0.5), 0 0 18px rgba(255,255,255,0.10);
  }
  .sk-monogram > span { transform: rotate(-45deg); line-height: 1; }
  .sk-brand-text { display: flex; flex-direction: column; font-family: var(--sk-serif); font-size: 19px; line-height: 1.1; }
  .sk-brand-text small {
    font-family: var(--sk-sans); font-size: 10px; letter-spacing: 0.24em;
    text-transform: uppercase; color: var(--sk-muted); margin-top: 3px;
  }
  .sk-nav-links { display: flex; gap: 26px; }
  .sk-nav-links a {
    color: var(--sk-charcoal-soft); text-decoration: none; font-size: 14px; font-weight: 550;
    letter-spacing: 0.02em; padding: 6px 2px; border-bottom: 1px solid transparent;
    transition: color 0.25s ease, border-color 0.25s ease;
  }
  .sk-nav-links a:hover { color: #fff; border-color: var(--sk-gold); }

  /* ---------- buttons ---------- */
  .sk-btn {
    display: inline-flex; align-items: center; justify-content: center; gap: 8px;
    padding: 13px 24px; border-radius: 999px; font-size: 14.5px; font-weight: 600;
    letter-spacing: 0.02em; text-decoration: none; white-space: nowrap;
    transition: transform 0.25s ease, box-shadow 0.25s ease, background 0.25s ease;
  }
  .sk-btn:hover { transform: translateY(-2px); }
  .sk-btn-dark {
    color: #111318; background: linear-gradient(180deg, #ffffff, #dde1e7);
    border: 1px solid #ffffff;
    box-shadow: 0 16px 36px rgba(0,0,0,0.5), 0 0 26px rgba(255,255,255,0.16), inset 0 1px 0 #ffffff;
  }
  .sk-btn-dark:hover { border-color: var(--sk-gold); box-shadow: 0 22px 44px rgba(0,0,0,0.55), 0 0 34px rgba(255,255,255,0.22), inset 0 1px 0 #ffffff; }
  .sk-btn-glass {
    color: var(--sk-charcoal); background: rgba(255,255,255,0.06);
    border: 1px solid rgba(255,255,255,0.20);
    box-shadow: 0 12px 28px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.16);
    backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px);
  }
  .sk-btn-glass:hover { border-color: var(--sk-gold-soft); background: rgba(255,255,255,0.09); }
  .sk-btn-light { color: #111318; background: linear-gradient(180deg, #ffffff, #eef0f3); border: 1px solid #fff; box-shadow: 0 16px 34px rgba(0,0,0,0.32); }
  .sk-btn-outline-light { color: #fff; background: rgba(255,255,255,0.06); border: 1px solid rgba(255,255,255,0.28); }
  .sk-btn-outline-light:hover { border-color: var(--sk-gold); }
  .sk-nav-cta { padding: 11px 22px; }
  .sk-page a:focus-visible, .sk-page button:focus-visible {
    outline: 2px solid var(--sk-gold); outline-offset: 3px; border-radius: 6px;
  }

  /* ---------- hero ---------- */
  .sk-hero {
    display: grid; grid-template-columns: 1.08fr 0.92fr; gap: 56px; align-items: center;
    padding: 84px 0 72px;
  }
  .sk-fade { animation: sk-fade-up 0.9s cubic-bezier(0.22, 0.8, 0.3, 1) both; }
  @keyframes sk-fade-up { from { opacity: 0; transform: translateY(26px); } to { opacity: 1; transform: none; } }
  .sk-badge {
    display: inline-flex; align-items: center; gap: 10px; margin: 0 0 26px;
    padding: 9px 16px; border-radius: 999px; font-size: 12px; font-weight: 650;
    letter-spacing: 0.16em; text-transform: uppercase; color: var(--sk-charcoal-soft);
    background: rgba(255,255,255,0.06); border: 1px solid var(--sk-gold-soft);
    box-shadow: inset 0 1px 0 rgba(255,255,255,0.16), 0 10px 24px rgba(0,0,0,0.4);
  }
  .sk-dot {
    width: 8px; height: 8px; border-radius: 50%; background: #ffffff; flex: none;
    box-shadow: 0 0 10px rgba(255,255,255,0.9), 0 0 0 0 rgba(255,255,255,0.4); animation: sk-pulse 2.4s ease-out infinite;
  }
  @keyframes sk-pulse {
    0% { box-shadow: 0 0 10px rgba(255,255,255,0.9), 0 0 0 0 rgba(255,255,255,0.35); }
    70% { box-shadow: 0 0 10px rgba(255,255,255,0.9), 0 0 0 9px rgba(255,255,255,0); }
    100% { box-shadow: 0 0 10px rgba(255,255,255,0.9), 0 0 0 0 rgba(255,255,255,0); }
  }
  .sk-h1 {
    margin: 0; font-family: var(--sk-serif); font-weight: 500;
    font-size: clamp(52px, 7.2vw, 88px); line-height: 1.02; letter-spacing: -0.01em;
    color: var(--sk-charcoal);
  }
  .sk-h1-italic {
    display: block; font-style: italic; font-weight: 400;
    background: linear-gradient(100deg, #ffffff 5%, #aeb6c0 45%, #c9a86a 80%, #f4f5f7 100%);
    -webkit-background-clip: text; background-clip: text; color: transparent;
  }
  .sk-hero-role {
    margin: 24px 0 0; font-size: 13px; font-weight: 650;
    letter-spacing: 0.3em; text-transform: uppercase; color: var(--sk-gold);
  }
  .sk-ornament { display: flex; align-items: center; gap: 14px; margin: 26px 0; max-width: 340px; }
  .sk-ornament-left { margin: 22px 0; }
  .sk-orn-line { flex: 1; height: 1px; background: linear-gradient(90deg, transparent, var(--sk-gold-soft), transparent); }
  .sk-diamond {
    width: 9px; height: 9px; flex: none; transform: rotate(45deg);
    background: rgba(255,255,255,0.08); border: 1.5px solid var(--sk-gold);
    box-shadow: 0 0 10px rgba(201,168,106,0.35);
  }
  .sk-diamond-sm { width: 6px; height: 6px; border-width: 1px; }
  .sk-diamond-light { background: transparent; border-color: var(--sk-gold); box-shadow: 0 0 8px rgba(201,168,106,0.4); }
  .sk-hero-text { margin: 0; font-size: 17.5px; line-height: 1.75; color: var(--sk-charcoal-soft); max-width: 560px; }
  .sk-hero-actions { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 34px; }

  .sk-hero-visual { position: relative; justify-self: center; width: min(440px, 100%); }
  .sk-arch {
    position: relative; padding: 12px;
    border-radius: 999px 999px 36px 36px;
    background: linear-gradient(165deg, rgba(255,255,255,0.11), rgba(255,255,255,0.03));
    border: 1px solid rgba(255,255,255,0.24);
    box-shadow: 0 40px 90px rgba(0,0,0,0.6), 0 0 80px rgba(255,255,255,0.10), inset 0 1px 0 rgba(255,255,255,0.35);
    backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px);
  }
  .sk-arch::after {
    content: ""; position: absolute; inset: 22px;
    border: 1px solid rgba(201,168,106,0.4);
    border-radius: 999px 999px 28px 28px; pointer-events: none;
  }
  .sk-arch img {
    display: block; width: 100%; aspect-ratio: 4 / 5; object-fit: cover;
    border-radius: 999px 999px 28px 28px;
  }
  .sk-idcard {
    position: absolute; left: -64px; bottom: -34px; width: 196px;
    filter: drop-shadow(0 30px 44px rgba(0,0,0,0.65)) drop-shadow(0 0 22px rgba(255,255,255,0.10));
    animation: sk-sway 7s ease-in-out infinite; transform-origin: 50% 0;
  }
  @keyframes sk-sway {
    0%, 100% { transform: rotate(-5.5deg); }
    50% { transform: rotate(-3.5deg); }
  }
  .sk-hero-chip {
    position: absolute; right: -14px; bottom: 34px;
    display: inline-flex; align-items: center; gap: 10px;
    padding: 12px 18px; border-radius: 999px; font-size: 13px; font-weight: 650;
    letter-spacing: 0.04em; color: var(--sk-charcoal);
    background: rgba(24,27,33,0.72); border: 1px solid rgba(255,255,255,0.20);
    box-shadow: 0 20px 40px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.20);
    backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px);
  }

  /* ---------- marquee ---------- */
  .sk-marquee {
    overflow: hidden; border-radius: 999px; margin: 26px 0 8px;
    background: linear-gradient(145deg, rgba(255,255,255,0.07), rgba(255,255,255,0.02));
    border: 1px solid rgba(255,255,255,0.14);
    box-shadow: 0 24px 48px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.16);
    backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px);
    -webkit-mask-image: linear-gradient(90deg, transparent, #000 6%, #000 94%, transparent);
    mask-image: linear-gradient(90deg, transparent, #000 6%, #000 94%, transparent);
  }
  .sk-marquee-track { display: flex; width: max-content; animation: sk-scroll 36s linear infinite; }
  .sk-marquee:hover .sk-marquee-track { animation-play-state: paused; }
  @keyframes sk-scroll { from { transform: translateX(0); } to { transform: translateX(-50%); } }
  .sk-marquee-set { display: flex; align-items: center; }
  .sk-marquee-item {
    display: inline-flex; align-items: center; gap: 26px; padding: 16px 13px 16px 26px;
    font-family: var(--sk-serif); font-style: italic; font-size: 17px; color: #f4f5f7;
    white-space: nowrap;
  }

  /* ---------- cards & sections ---------- */
  .sk-card {
    position: relative; overflow: hidden; border-radius: 26px; padding: 30px;
    background: linear-gradient(160deg, rgba(255,255,255,0.075), rgba(255,255,255,0.028));
    border: 1px solid rgba(255,255,255,0.13);
    box-shadow: 0 24px 52px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.16), inset 0 -1px 0 rgba(255,255,255,0.04);
    backdrop-filter: blur(16px) saturate(1.12);
    -webkit-backdrop-filter: blur(16px) saturate(1.12);
    transition: transform 0.35s ease, box-shadow 0.35s ease, border-color 0.35s ease;
  }
  .sk-card::after {
    content: ""; position: absolute; inset: 0; pointer-events: none;
    background: linear-gradient(115deg, transparent 32%, rgba(255,255,255,0.14) 48%, transparent 64%);
    transform: translateX(-130%); transition: transform 0.9s ease;
  }
  .sk-card:hover {
    transform: translateY(-5px);
    border-color: rgba(201,168,106,0.45);
    box-shadow: 0 36px 68px rgba(0,0,0,0.55), 0 0 40px rgba(255,255,255,0.06), inset 0 1px 0 rgba(255,255,255,0.22);
  }
  .sk-card:hover::after { transform: translateX(130%); }
  .sk-card h3 { margin: 0 0 12px; font-family: var(--sk-serif); font-weight: 600; font-size: 23px; color: var(--sk-charcoal); }
  .sk-card p { margin: 0; line-height: 1.72; color: var(--sk-charcoal-soft); font-size: 15.5px; }

  .sk-section { padding: 72px 0 8px; scroll-margin-top: 110px; }
  .sk-head { margin-bottom: 38px; max-width: 720px; }
  .sk-eyebrow {
    display: flex; align-items: center; gap: 14px; margin: 0 0 16px;
    font-size: 12px; font-weight: 700; letter-spacing: 0.3em; text-transform: uppercase;
    color: var(--sk-gold);
  }
  .sk-head-num { font-family: var(--sk-serif); font-style: italic; font-size: 17px; letter-spacing: 0; color: var(--sk-gold); }
  .sk-rule { width: 52px; height: 1px; background: linear-gradient(90deg, var(--sk-gold), transparent); flex: none; }
  .sk-h2 {
    margin: 0; font-family: var(--sk-serif); font-weight: 500;
    font-size: clamp(34px, 4.4vw, 50px); line-height: 1.12; color: var(--sk-charcoal);
  }
  .sk-head-sub { margin: 16px 0 0; font-size: 16px; line-height: 1.7; color: var(--sk-muted); }
  .sk-section-note { margin: 26px 2px 0; color: var(--sk-muted); font-size: 15px; }
  .sk-section-note a, .sk-facts a, .sk-footer a { color: var(--sk-charcoal); font-weight: 600; text-decoration-color: var(--sk-gold); text-underline-offset: 3px; }

  .sk-stats { display: grid; grid-template-columns: repeat(4, 1fr); gap: 18px; padding-top: 44px; }
  .sk-stat { text-align: center; padding: 30px 18px; }
  .sk-stat-value { font-family: var(--sk-serif); font-size: clamp(26px, 3vw, 36px); color: var(--sk-charcoal); margin: 0 0 8px !important; }
  .sk-stat-label { font-size: 12px !important; font-weight: 650; letter-spacing: 0.14em; text-transform: uppercase; color: var(--sk-muted) !important; line-height: 1.55 !important; }

  .sk-about-grid { display: grid; grid-template-columns: 1.35fr 0.85fr; gap: 20px; align-items: stretch; }
  .sk-about-main p + p { margin-top: 18px; }
  .sk-about-main p { font-size: 16.5px; }
  .sk-facts-title { font-size: 13px !important; font-family: var(--sk-sans) !important; font-weight: 700 !important; letter-spacing: 0.26em; text-transform: uppercase; color: var(--sk-muted) !important; }
  .sk-facts dl { margin: 6px 0 0; }
  .sk-facts dl div { padding: 13px 0; border-top: 1px solid rgba(255,255,255,0.10); }
  .sk-facts dt { font-size: 11px; font-weight: 700; letter-spacing: 0.2em; text-transform: uppercase; color: var(--sk-muted); margin-bottom: 5px; }
  .sk-facts dd { margin: 0; font-size: 15.5px; line-height: 1.55; color: var(--sk-charcoal); font-weight: 550; }

  .sk-grid-3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; }
  .sk-service { padding-top: 38px; }
  .sk-numeral {
    font-family: var(--sk-serif); font-style: italic; font-size: 40px; line-height: 1;
    color: var(--sk-gold); margin: 0 0 20px !important;
  }
  .sk-tags { display: flex; flex-wrap: wrap; gap: 8px; list-style: none; margin: 20px 0 0; padding: 0; }
  .sk-tags li {
    padding: 7px 13px; border-radius: 999px; font-size: 12.5px; font-weight: 600;
    color: var(--sk-charcoal-soft);
    background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.14);
    box-shadow: inset 0 1px 0 rgba(255,255,255,0.10);
  }

  .sk-skills-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; }
  .sk-skill-group h3 { font-size: 20px; }
  .sk-skill-group .sk-tags { margin-top: 6px; }

  .sk-project { padding-top: 36px; }
  .sk-project::before {
    content: ""; position: absolute; top: 0; left: 30px; right: 30px; height: 2px;
    background: linear-gradient(90deg, transparent, var(--sk-gold-soft), transparent);
  }
  .sk-project-num {
    font-family: var(--sk-serif); font-style: italic; font-size: 17px;
    color: var(--sk-gold); margin: 0 0 14px !important;
  }

  .sk-timeline { list-style: none; margin: 0; padding: 0 0 0 34px; position: relative; display: grid; gap: 18px; }
  .sk-timeline::before {
    content: ""; position: absolute; left: 8px; top: 12px; bottom: 12px; width: 1px;
    background: linear-gradient(180deg, transparent, rgba(201,168,106,0.55) 8%, rgba(139,147,159,0.6) 92%, transparent);
  }
  .sk-timeline-item { position: relative; }
  .sk-timeline-dot {
    position: absolute; left: -31px; top: 38px; width: 11px; height: 11px;
    transform: rotate(45deg); background: #14171c; border: 2px solid var(--sk-gold);
    box-shadow: 0 0 12px rgba(201,168,106,0.45); z-index: 1;
  }
  .sk-exp-top { display: flex; justify-content: space-between; align-items: baseline; gap: 18px; flex-wrap: wrap; }
  .sk-exp-top h3 { margin-bottom: 4px; }
  .sk-exp-period {
    font-size: 12px !important; font-weight: 700; letter-spacing: 0.16em; text-transform: uppercase;
    color: var(--sk-muted) !important; white-space: nowrap;
  }
  .sk-exp-org { font-family: var(--sk-serif); font-style: italic; font-size: 16.5px !important; color: var(--sk-gold) !important; margin-bottom: 10px !important; }

  .sk-cred-grid { display: grid; grid-template-columns: 1.35fr 0.85fr; gap: 20px; align-items: stretch; }
  .sk-cred-list { list-style: none; margin: 8px 0 0; padding: 0; display: grid; gap: 4px; }
  .sk-cred-list li {
    display: flex; align-items: baseline; gap: 14px; padding: 11px 0;
    border-top: 1px solid rgba(255,255,255,0.10);
    font-size: 15.5px; line-height: 1.55; color: var(--sk-charcoal-soft);
  }
  .sk-cred-list li:first-child { border-top: none; }
  .sk-cred-list .sk-diamond { position: relative; top: -1px; }
  .sk-edu-degree { font-family: var(--sk-serif); font-size: 22px !important; color: var(--sk-charcoal) !important; margin-bottom: 6px !important; }
  .sk-muted { color: var(--sk-muted) !important; }

  /* ---------- contact ---------- */
  .sk-contact {
    position: relative; overflow: hidden; border-radius: 36px;
    padding: clamp(42px, 6vw, 72px);
    color: #f4f5f7;
    background:
      radial-gradient(720px 380px at 88% -10%, rgba(255,255,255,0.14), rgba(255,255,255,0) 58%),
      radial-gradient(600px 360px at 0% 110%, rgba(201,168,106,0.10), rgba(201,168,106,0) 60%),
      linear-gradient(150deg, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0.03) 55%, rgba(0,0,0,0.25) 100%);
    border: 1px solid rgba(201,168,106,0.4);
    box-shadow: 0 44px 90px rgba(0,0,0,0.6), 0 0 70px rgba(255,255,255,0.05), inset 0 1px 0 rgba(255,255,255,0.22);
    backdrop-filter: blur(16px); -webkit-backdrop-filter: blur(16px);
  }
  .sk-contact::after {
    content: ""; position: absolute; inset: 14px; border-radius: 26px;
    border: 1px solid rgba(201,168,106,0.32); pointer-events: none;
  }
  .sk-eyebrow-light { color: var(--sk-gold); }
  .sk-eyebrow-light .sk-head-num { color: var(--sk-gold); }
  .sk-eyebrow-light .sk-rule { background: linear-gradient(90deg, var(--sk-gold), transparent); }
  .sk-contact-title {
    margin: 0; font-family: var(--sk-serif); font-weight: 500;
    font-size: clamp(38px, 5.4vw, 64px); line-height: 1.1; color: #fff;
  }
  .sk-contact-title span { display: block; font-style: italic; color: var(--sk-gold); }
  .sk-contact-text { margin: 24px 0 0; max-width: 640px; font-size: 16.5px; line-height: 1.75; color: rgba(244,245,247,0.86); }
  .sk-rate-pills { display: flex; flex-wrap: wrap; gap: 10px; list-style: none; margin: 28px 0 0; padding: 0; }
  .sk-rate-pills li {
    padding: 10px 18px; border-radius: 999px; font-size: 13.5px; font-weight: 600;
    background: rgba(255,255,255,0.05); border: 1px solid var(--sk-gold-soft);
    box-shadow: inset 0 1px 0 rgba(255,255,255,0.14);
  }
  .sk-contact-actions { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 34px; position: relative; z-index: 1; }

  .sk-footer {
    width: min(1180px, calc(100% - 40px)); margin: 0 auto;
    padding: 54px 0 46px; text-align: center;
    display: flex; flex-direction: column; align-items: center; gap: 12px;
  }
  .sk-footer p { margin: 0; font-size: 14.5px; color: var(--sk-charcoal-soft); line-height: 1.6; }

  /* ---------- responsive ---------- */
  @media (max-width: 1020px) {
    .sk-nav-links { display: none; }
    .sk-hero { grid-template-columns: 1fr; gap: 64px; padding-top: 60px; }
    .sk-hero-copy { text-align: center; }
    .sk-hero-text { margin: 0 auto; }
    .sk-ornament { margin-left: auto; margin-right: auto; }
    .sk-hero-actions { justify-content: center; }
    .sk-grid-3, .sk-skills-grid { grid-template-columns: repeat(2, 1fr); }
    .sk-stats { grid-template-columns: repeat(2, 1fr); }
    .sk-about-grid, .sk-cred-grid { grid-template-columns: 1fr; }
  }
  @media (max-width: 640px) {
    .sk-main, .sk-nav-wrap, .sk-footer { width: calc(100% - 28px); }
    .sk-brand-text { font-size: 17px; }
    .sk-nav-cta { padding: 10px 16px; font-size: 13.5px; }
    .sk-hero { padding: 44px 0 56px; }
    .sk-hero-role { letter-spacing: 0.18em; line-height: 1.9; }
    .sk-hero-visual { width: min(340px, 92%); }
    .sk-idcard { left: -26px; bottom: -26px; width: 138px; }
    .sk-hero-chip { right: -4px; bottom: 20px; font-size: 12px; padding: 10px 14px; }
    .sk-grid-3, .sk-skills-grid, .sk-stats { grid-template-columns: 1fr; }
    .sk-section { padding-top: 56px; }
    .sk-card { padding: 26px 22px; }
    .sk-timeline { padding-left: 26px; }
    .sk-timeline-dot { left: -23px; }
    .sk-contact-actions .sk-btn { width: 100%; }
    .sk-hero-actions .sk-btn { flex: 1 1 42%; }
  }
  @media (prefers-reduced-motion: reduce) {
    html { scroll-behavior: auto; }
    .sk-fade, .sk-idcard, .sk-dot, .sk-marquee-track { animation: none !important; }
    .sk-card, .sk-btn, .sk-card::after { transition: none !important; }
    .sk-card:hover, .sk-btn:hover { transform: none; }
  }
`;
