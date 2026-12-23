const skills = [
  {
    title: "Frontend",
    items: ["React", "JavaScript", "TypeScript", "Tailwind CSS", "Vite", "HTML / CSS", "Bootstrap"],
  },
  {
    title: "Backend & APIs",
    items: ["Node.js", "Express.js", "FastAPI", "Python", "REST APIs", "WebSockets", "Socket.IO"],
  },
  {
    title: "Databases",
    items: ["MongoDB", "MySQL", "PostgreSQL", "SQLite"],
  },
  {
    title: "AI & Automation",
    items: ["LLM Integrations", "RAG", "n8n", "Groq AI", "Gemini", "OpenCV", "Pandas", "NumPy"],
  },
  {
    title: "Tools & Testing",
    items: ["Git", "GitHub", "Docker", "Playwright", "Selenium", "Jest", "Vitest"],
  },
];

const projects = [
  {
    name: "NVIAM Pulse",
    tag: "AI Marketing Operations Platform",
    description:
      "Full-stack platform for AI-assisted LinkedIn content creation, approval workflows and scheduled publishing, with lead discovery, deduplication, business-fit scoring, signed webhooks, health monitoring and automated tests.",
    tech: ["React", "Node.js", "Express", "MongoDB", "n8n", "Groq AI", "Tailwind CSS", "Jest", "Vitest"],
  },
  {
    name: "Hyderabad Citizen Echo",
    tag: "Civic Intelligence Platform",
    description:
      "Regional news collection and civic-issue analysis platform with an asynchronous FastAPI backend, LLM-assisted classification, Chrome extension collection and real-time dashboard telemetry.",
    tech: ["Python", "FastAPI", "SQLite", "WebSockets", "Chrome MV3", "DeepSeek"],
  },
  {
    name: "NVIAM Code",
    tag: "Cloud IDE",
    description:
      "Browser-based cloud IDE with real-time collaboration, JWT authentication and AI code assistance, built for deployment on Vercel and Railway.",
    tech: ["React", "Monaco Editor", "WebContainer API", "Node.js", "Express", "MongoDB", "Socket.IO"],
  },
  {
    name: "AI-Vision Proctor",
    tag: "Online Cheating Detection",
    description:
      "Browser-based exam proctoring system that detects gaze deviation, banned objects and face anomalies, with an admin dashboard for review.",
    tech: ["Socket.IO", "YOLO ONNX", "MediaPipe WebAssembly"],
  },
  {
    name: "AI Code Optimizer",
    tag: "Code Performance & Energy Analysis",
    description:
      "Full-stack application that executes user code, measures CPU, memory and energy consumption, and generates AI-optimized versions with an analytics dashboard and execution history.",
    tech: ["React", "Node.js", "Express", "Gemini AI", "Groq AI"],
  },
  {
    name: "MindScribe",
    tag: "AI Learning Workspace",
    description:
      "AI workspace that converts documents into structured notes, insights and study visuals using a BM25-based RAG pipeline.",
    tech: ["LLMs", "BM25-based RAG"],
  },
];

const experience = [
  {
    role: "Data Analyst & AI Solutions Intern",
    company: "RadixTech",
    place: "Hyderabad, Pakistan · On-site",
    period: "Jun – Jul 2026",
    detail:
      "Analyzed datasets, extracted actionable insights and presented findings through data visualizations, while contributing to AI application use cases.",
  },
  {
    role: "Artificial Intelligence Intern",
    company: "DecodeLabs",
    place: "Remote",
    period: "May – Jun 2026",
    detail:
      "Studied core AI concepts and applied them in practical projects, collaborating on problem-solving and technical development tasks using AI and machine learning.",
  },
  {
    role: "Web Development Intern",
    company: "GAO Tek Inc.",
    place: "Remote",
    period: "Feb – May 2026",
    detail:
      "Contributed to web development workflows and their optimization as a member of the Uploading Team, alongside a parallel skill-development track.",
  },
  {
    role: "Web Developer Trainee",
    company: "iTeck Solution",
    place: "On-site",
    period: "Jan – May 2024",
    detail:
      "Built modular, responsive HTML, CSS and JavaScript components and standardized the design system to reduce code redundancy.",
  },
  {
    role: "Remote Project Work",
    company: "Independent",
    place: "Remote",
    period: "2024 – Present",
    detail: "Full-stack web and AI/automation project work for remote clients.",
  },
];

const certifications = [
  "Prompt Engineering — AI Certification (2025)",
  "Google AI Essentials (2025)",
  "How to Make AI Agents (2026)",
  "Web Development & Designing — NAVTTC (2024), Best Performance Award",
  "Python Programming — Digital Sindh Institute (2023)",
  "Web Designing — Digital Sindh Institute (2023)",
];

const achievements = [
  "Winner — Output Prediction Game Competition (2025)",
  "Participant — Tensor AI Hackathon, IEEE SZABIST (2025)",
  "BS Software Engineering, SZABIST University — expected January 2027",
  "Pre-Engineering, Degree Girls College (2022)",
];

const styles = `
  :root {
    --charcoal: #23272e;
    --charcoal-2: #2f353d;
    --ink: #171a1f;
    --coral: #ff6f61;
    --coral-soft: #ffb3ab;
    --text: #f6f2f0;
    --muted: #c9cdd4;
    --glass: rgba(255, 255, 255, 0.07);
    --glass-strong: rgba(255, 255, 255, 0.11);
    --border: rgba(255, 255, 255, 0.16);
    --shadow: 0 24px 60px rgba(0, 0, 0, 0.42);
  }
  * { box-sizing: border-box; }
  html { scroll-behavior: smooth; }
  body { margin: 0; background: var(--ink); }
  .page {
    min-height: 100vh;
    color: var(--text);
    font-family: Inter, ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
    background:
      radial-gradient(720px 460px at 12% -6%, rgba(255, 111, 97, 0.28), transparent 62%),
      radial-gradient(820px 520px at 92% 4%, rgba(255, 111, 97, 0.16), transparent 60%),
      radial-gradient(900px 640px at 50% 112%, rgba(255, 111, 97, 0.13), transparent 62%),
      linear-gradient(160deg, #171a1f 0%, var(--charcoal) 46%, #1d2128 100%);
    overflow-x: hidden;
  }
  .page a { color: inherit; }
  .page a:focus-visible, .page button:focus-visible {
    outline: 3px solid var(--coral);
    outline-offset: 3px;
    border-radius: 10px;
  }
  .nav {
    position: sticky;
    top: 0;
    z-index: 50;
    backdrop-filter: blur(18px) saturate(150%);
    -webkit-backdrop-filter: blur(18px) saturate(150%);
    background: rgba(23, 26, 31, 0.62);
    border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  }
  .nav-inner {
    max-width: 1160px;
    margin: 0 auto;
    padding: 14px 22px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 18px;
  }
  .brand {
    display: flex;
    align-items: center;
    gap: 12px;
    text-decoration: none;
    font-weight: 800;
    letter-spacing: 0.2px;
    white-space: nowrap;
  }
  .brand-mark {
    width: 38px;
    height: 38px;
    border-radius: 12px;
    display: grid;
    place-items: center;
    color: #24100d;
    background: linear-gradient(145deg, #ffb3ab, var(--coral));
    box-shadow: 0 10px 26px rgba(255, 111, 97, 0.38), inset 0 1px 0 rgba(255,255,255,0.65);
    font-size: 15px;
  }
  .nav-links { display: flex; gap: 6px; flex-wrap: wrap; justify-content: flex-end; }
  .nav-links a {
    text-decoration: none;
    color: var(--muted);
    font-size: 14px;
    font-weight: 650;
    padding: 8px 12px;
    border-radius: 999px;
    transition: color 0.2s ease, background 0.2s ease;
  }
  .nav-links a:hover { color: #fff; background: rgba(255, 255, 255, 0.09); }
  .wrap { max-width: 1160px; margin: 0 auto; padding: 0 22px; }
  .hero {
    display: grid;
    grid-template-columns: minmax(0, 1.12fr) minmax(300px, 0.88fr);
    gap: 44px;
    align-items: center;
    padding: 72px 0 58px;
  }
  .badge {
    display: inline-flex;
    align-items: center;
    gap: 9px;
    padding: 8px 14px;
    border-radius: 999px;
    border: 1px solid rgba(255, 111, 97, 0.5);
    background: rgba(255, 111, 97, 0.13);
    color: #ffd9d4;
    font-size: 13px;
    font-weight: 750;
    letter-spacing: 0.4px;
    text-transform: uppercase;
  }
  .badge-dot {
    width: 9px;
    height: 9px;
    border-radius: 50%;
    background: var(--coral);
    box-shadow: 0 0 0 5px rgba(255, 111, 97, 0.18), 0 0 18px rgba(255, 111, 97, 0.85);
  }
  h1 {
    margin: 22px 0 12px;
    font-size: clamp(46px, 7vw, 78px);
    line-height: 0.98;
    letter-spacing: -2px;
  }
  h1 .coral { color: var(--coral); }
  .role {
    margin: 0;
    font-size: clamp(19px, 2.6vw, 27px);
    line-height: 1.35;
    font-weight: 750;
    color: #fff;
  }
  .hero-copy {
    margin: 20px 0 0;
    max-width: 640px;
    color: var(--muted);
    font-size: 17px;
    line-height: 1.75;
  }
  .hero-meta {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    margin-top: 24px;
    color: #e8e2df;
    font-size: 14px;
    font-weight: 650;
  }
  .hero-meta span {
    padding: 8px 12px;
    border: 1px solid var(--border);
    border-radius: 999px;
    background: rgba(255, 255, 255, 0.06);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
  }
  .actions { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 32px; }
  .btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-height: 48px;
    padding: 12px 20px;
    border-radius: 999px;
    text-decoration: none;
    font-weight: 800;
    font-size: 15px;
    border: 1px solid var(--border);
    background: var(--glass);
    backdrop-filter: blur(14px) saturate(150%);
    -webkit-backdrop-filter: blur(14px) saturate(150%);
    box-shadow: inset 0 1px 0 rgba(255,255,255,0.22);
    transition: transform 0.2s ease, border-color 0.2s ease, background 0.2s ease;
  }
  .btn:hover { transform: translateY(-2px); border-color: rgba(255, 111, 97, 0.65); background: var(--glass-strong); }
  .btn-primary {
    color: #2a100c;
    border-color: rgba(255, 179, 171, 0.8);
    background: linear-gradient(145deg, #ffb3ab, var(--coral));
    box-shadow: 0 16px 38px rgba(255, 111, 97, 0.34), inset 0 1px 0 rgba(255,255,255,0.7);
  }
  .hero-visual {
    position: relative;
    min-height: 560px;
  }
  .photo-card {
    margin: 0;
    position: absolute;
    left: 0;
    top: 34px;
    width: min(78%, 380px);
    padding: 12px;
    border-radius: 34px;
    border: 1px solid rgba(255, 255, 255, 0.24);
    background: linear-gradient(150deg, rgba(255,255,255,0.16), rgba(255,255,255,0.05));
    backdrop-filter: blur(20px) saturate(160%);
    -webkit-backdrop-filter: blur(20px) saturate(160%);
    box-shadow: var(--shadow), inset 0 1px 0 rgba(255,255,255,0.35);
    transform: rotate(-2deg);
  }
  .photo-card img {
    display: block;
    width: 100%;
    aspect-ratio: 1 / 1;
    object-fit: cover;
    border-radius: 25px;
  }
  .photo-caption {
    display: flex;
    justify-content: space-between;
    gap: 12px;
    padding: 13px 6px 3px;
    font-size: 13px;
    color: var(--muted);
    font-weight: 700;
  }
  .photo-caption strong { color: #fff; }
  .id-card {
    display: block;
    position: absolute;
    right: 0;
    bottom: 0;
    width: min(52%, 255px);
    filter: drop-shadow(0 28px 42px rgba(0, 0, 0, 0.48));
    transform: rotate(3deg);
    transition: transform 0.25s ease;
  }
  .id-card:hover { transform: rotate(0deg) translateY(-5px); }
  .section { padding: 58px 0; scroll-margin-top: 92px; }
  .section-head { max-width: 760px; margin-bottom: 28px; }
  .eyebrow {
    margin: 0 0 10px;
    color: var(--coral-soft);
    font-size: 13px;
    font-weight: 850;
    letter-spacing: 2.2px;
    text-transform: uppercase;
  }
  h2 {
    margin: 0;
    font-size: clamp(32px, 4.6vw, 48px);
    line-height: 1.08;
    letter-spacing: -1.2px;
  }
  .section-head p, .lead {
    color: var(--muted);
    font-size: 16.5px;
    line-height: 1.78;
  }
  .glass {
    border: 1px solid var(--border);
    border-radius: 28px;
    background: linear-gradient(150deg, rgba(255,255,255,0.11), rgba(255,255,255,0.045));
    backdrop-filter: blur(20px) saturate(155%);
    -webkit-backdrop-filter: blur(20px) saturate(155%);
    box-shadow: var(--shadow), inset 0 1px 0 rgba(255,255,255,0.24);
  }
  .about-grid {
    display: grid;
    grid-template-columns: minmax(0, 1.25fr) minmax(280px, 0.75fr);
    gap: 22px;
  }
  .about-main { padding: 34px; }
  .about-main p { margin: 0 0 18px; color: var(--muted); line-height: 1.82; font-size: 16.5px; }
  .about-main p:last-child { margin-bottom: 0; }
  .about-main strong { color: #fff; }
  .facts { padding: 28px; }
  .facts h3, .card h3 { margin: 0 0 16px; font-size: 20px; letter-spacing: -0.3px; }
  .fact { padding: 14px 0; border-top: 1px solid rgba(255,255,255,0.1); }
  .fact:first-of-type { border-top: 0; padding-top: 0; }
  .fact span { display: block; color: var(--coral-soft); font-size: 12px; font-weight: 850; letter-spacing: 1.5px; text-transform: uppercase; }
  .fact strong { display: block; margin-top: 5px; line-height: 1.5; }
  .grid { display: grid; gap: 20px; }
  .skills-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  .projects-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .card {
    padding: 27px;
    transition: transform 0.22s ease, border-color 0.22s ease, background 0.22s ease;
  }
  .card:hover {
    transform: translateY(-5px);
    border-color: rgba(255, 111, 97, 0.55);
    background: linear-gradient(150deg, rgba(255,255,255,0.14), rgba(255,111,97,0.07));
  }
  .chips { display: flex; flex-wrap: wrap; gap: 8px; }
  .chip {
    padding: 7px 11px;
    border-radius: 999px;
    border: 1px solid rgba(255,255,255,0.14);
    background: rgba(23, 26, 31, 0.34);
    color: #eee9e7;
    font-size: 13px;
    font-weight: 680;
    line-height: 1.25;
  }
  .project-tag {
    margin: 0 0 10px;
    color: var(--coral-soft);
    font-size: 12.5px;
    font-weight: 850;
    letter-spacing: 1.5px;
    text-transform: uppercase;
  }
  .card p { margin: 0 0 20px; color: var(--muted); line-height: 1.72; font-size: 15.5px; }
  .timeline { display: grid; gap: 16px; }
  .job {
    display: grid;
    grid-template-columns: 190px minmax(0, 1fr);
    gap: 28px;
    padding: 27px;
  }
  .period { color: var(--coral-soft); font-weight: 850; line-height: 1.5; }
  .job h3 { margin: 0; font-size: 21px; }
  .job .company { margin: 6px 0 12px; color: #fff; font-weight: 750; }
  .job .company span { color: var(--muted); font-weight: 600; }
  .job p { margin: 0; color: var(--muted); line-height: 1.72; }
  .two-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
  .list-card { padding: 29px; }
  .list-card ul { margin: 0; padding: 0; list-style: none; }
  .list-card li {
    position: relative;
    padding: 12px 0 12px 28px;
    border-top: 1px solid rgba(255,255,255,0.1);
    color: var(--muted);
    line-height: 1.6;
  }
  .list-card li:first-child { border-top: 0; }
  .list-card li::before {
    content: "";
    position: absolute;
    left: 2px;
    top: 20px;
    width: 9px;
    height: 9px;
    border-radius: 50%;
    background: var(--coral);
    box-shadow: 0 0 14px rgba(255, 111, 97, 0.75);
  }
  .contact {
    position: relative;
    overflow: hidden;
    padding: clamp(30px, 6vw, 58px);
    text-align: center;
  }
  .contact::before {
    content: "";
    position: absolute;
    width: 520px;
    height: 520px;
    left: 50%;
    top: -360px;
    transform: translateX(-50%);
    border-radius: 50%;
    background: radial-gradient(circle, rgba(255,111,97,0.42), transparent 66%);
    pointer-events: none;
  }
  .contact > * { position: relative; }
  .contact h2 { max-width: 760px; margin: 0 auto; }
  .contact p { max-width: 760px; margin: 20px auto 0; color: var(--muted); line-height: 1.78; font-size: 16.5px; }
  .salary {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 12px;
    margin-top: 28px;
  }
  .salary span {
    padding: 12px 16px;
    border-radius: 16px;
    border: 1px solid rgba(255, 111, 97, 0.42);
    background: rgba(255, 111, 97, 0.11);
    font-weight: 800;
  }
  .contact .actions { justify-content: center; }
  footer {
    padding: 34px 22px 44px;
    text-align: center;
    color: #9ea5b1;
    font-size: 14px;
    line-height: 1.7;
  }
  footer a { color: var(--coral-soft); text-underline-offset: 3px; }
  @media (max-width: 920px) {
    .hero { grid-template-columns: 1fr; padding-top: 52px; }
    .hero-visual { min-height: 520px; max-width: 560px; width: 100%; margin: 0 auto; }
    .about-grid, .two-grid { grid-template-columns: 1fr; }
    .skills-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  }
  @media (max-width: 680px) {
    .nav-inner { align-items: flex-start; flex-direction: column; gap: 8px; padding-top: 12px; padding-bottom: 12px; }
    .nav-links { justify-content: flex-start; }
    .nav-links a { padding: 6px 9px; font-size: 13px; }
    .wrap { padding: 0 16px; }
    .hero { gap: 30px; padding: 42px 0 42px; }
    .hero-visual { min-height: 470px; }
    .photo-card { width: 76%; top: 18px; }
    .id-card { width: 48%; }
    .section { padding: 42px 0; scroll-margin-top: 132px; }
    .projects-grid, .skills-grid { grid-template-columns: 1fr; }
    .job { grid-template-columns: 1fr; gap: 12px; }
    .about-main, .facts, .card, .job, .list-card { padding: 24px; }
    .btn { flex: 1 1 auto; }
  }
  @media (prefers-reduced-motion: reduce) {
    html { scroll-behavior: auto; }
    .page *, .page *::before, .page *::after { transition: none !important; }
  }
`;

export default function App() {
  return (
    <div className="page">
      <style>{styles}</style>

      <header className="nav">
        <div className="nav-inner">
          <a className="brand" href="#top" aria-label="Sineha Kumari — home">
            <span className="brand-mark" aria-hidden="true">SK</span>
            <span>Sineha Kumari</span>
          </a>
          <nav className="nav-links" aria-label="Portfolio sections">
            <a href="#about">About</a>
            <a href="#skills">Skills</a>
            <a href="#projects">Projects</a>
            <a href="#experience">Experience</a>
            <a href="#contact">Contact</a>
          </nav>
        </div>
      </header>

      <main id="top" className="wrap">
        <section className="hero" aria-labelledby="hero-heading">
          <div>
            <span className="badge">
              <span className="badge-dot" aria-hidden="true" />
              Open to Remote Roles
            </span>
            <h1 id="hero-heading">
              Sineha <span className="coral">Kumari</span>
            </h1>
            <p className="role">
              Software Engineer | Full-Stack Developer | AI &amp; Automation
            </p>
            <p className="hero-copy">
              I build production-minded web applications and AI-powered tools with
              React, Node.js and FastAPI — from clean interfaces and secure APIs to
              LLM integrations, RAG pipelines and workflow automation.
            </p>
            <div className="hero-meta" aria-label="Location and education">
              <span>Hyderabad, Sindh, Pakistan</span>
              <span>BS Software Engineering · SZABIST</span>
              <span>Expected January 2027</span>
            </div>
            <div className="actions">
              <a className="btn btn-primary" href="#projects">View Projects</a>
              <a className="btn" href="https://github.com/Sineha123" target="_blank" rel="noreferrer">GitHub</a>
              <a
                className="btn"
                href="https://www.linkedin.com/in/sineha-kumari-050a63265"
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn
              </a>
              <a className="btn" href="mailto:sneharani817@gmail.com">Email Me</a>
            </div>
          </div>

          <div className="hero-visual" aria-label="Portrait and developer ID card">
            <figure className="photo-card">
              <img
                src="/profile.jpg"
                alt="Sineha Kumari at the SZABIST University Career Fair 2026"
                width="900"
                height="900"
              />
              <figcaption className="photo-caption">
                <strong>SZABIST Career Fair 2026</strong>
                <span>Hyderabad Campus</span>
              </figcaption>
            </figure>
            <img
              className="id-card"
              src="/id-card.png"
              alt="Charcoal and coral developer ID card for Sineha Kumari, Software Engineer, open to remote roles"
              width="900"
              height="1280"
            />
          </div>
        </section>

        <section className="section" id="about" aria-labelledby="about-heading">
          <div className="section-head">
            <p className="eyebrow">About</p>
            <h2 id="about-heading">Full-stack engineering, with AI built in.</h2>
          </div>
          <div className="about-grid">
            <article className="glass about-main">
              <p>
                I am a final-year <strong>BS Software Engineering student at SZABIST
                University</strong>, expected to graduate in <strong>January 2027</strong>,
                based in Hyderabad, Pakistan.
              </p>
              <p>
                My work spans the full stack: <strong>React</strong> interfaces,
                <strong> Node.js/Express</strong> and <strong>Python/FastAPI</strong> backends,
                REST APIs, real-time features with WebSockets, and databases including
                MongoDB, MySQL, PostgreSQL and SQLite.
              </p>
              <p>
                I also build <strong>LLM integrations, RAG pipelines and automation
                workflows</strong> using tools such as n8n, Groq AI and Gemini. Across
                internships and projects, I focus on clean architecture, authentication,
                testing and deploying applications that work reliably.
              </p>
              <p>Alongside my studies, I have delivered remote project work since 2024.</p>
            </article>

            <aside className="glass facts" aria-label="Quick facts">
              <h3>Quick Facts</h3>
              <div className="fact">
                <span>Focus</span>
                <strong>Full-Stack Development · AI &amp; Automation</strong>
              </div>
              <div className="fact">
                <span>Core Stack</span>
                <strong>React · Node.js · FastAPI · Python</strong>
              </div>
              <div className="fact">
                <span>Education</span>
                <strong>BS Software Engineering, SZABIST — Jan 2027</strong>
              </div>
              <div className="fact">
                <span>Location</span>
                <strong>Hyderabad, Sindh, Pakistan</strong>
              </div>
              <div className="fact">
                <span>Availability</span>
                <strong>Remote roles and paid internships</strong>
              </div>
            </aside>
          </div>
        </section>

        <section className="section" id="skills" aria-labelledby="skills-heading">
          <div className="section-head">
            <p className="eyebrow">Skills</p>
            <h2 id="skills-heading">Tools I build with</h2>
            <p>
              A practical stack for shipping complete products — interface, API,
              database, AI features, automation and tests.
            </p>
          </div>
          <div className="grid skills-grid">
            {skills.map((group) => (
              <article className="glass card" key={group.title}>
                <h3>{group.title}</h3>
                <div className="chips">
                  {group.items.map((item) => (
                    <span className="chip" key={item}>{item}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section" id="projects" aria-labelledby="projects-heading">
          <div className="section-head">
            <p className="eyebrow">Featured Projects</p>
            <h2 id="projects-heading">Selected work</h2>
            <p>
              AI platforms, real-time systems, developer tools and learning products —
              each built end to end, from data model to interface.
            </p>
          </div>
          <div className="grid projects-grid">
            {projects.map((project) => (
              <article className="glass card" key={project.name}>
                <p className="project-tag">{project.tag}</p>
                <h3>{project.name}</h3>
                <p>{project.description}</p>
                <div className="chips" aria-label={project.name + " technologies"}>
                  {project.tech.map((item) => (
                    <span className="chip" key={item}>{item}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section" id="experience" aria-labelledby="experience-heading">
          <div className="section-head">
            <p className="eyebrow">Experience</p>
            <h2 id="experience-heading">Internships &amp; project work</h2>
          </div>
          <div className="timeline">
            {experience.map((job) => (
              <article className="glass job" key={job.role + job.company}>
                <div className="period">{job.period}</div>
                <div>
                  <h3>{job.role}</h3>
                  <p className="company">
                    {job.company} <span>· {job.place}</span>
                  </p>
                  <p>{job.detail}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section" aria-labelledby="credentials-heading">
          <div className="section-head">
            <p className="eyebrow">Credentials</p>
            <h2 id="credentials-heading">Certifications &amp; achievements</h2>
          </div>
          <div className="two-grid">
            <article className="glass list-card">
              <h3>Certifications</h3>
              <ul>
                {certifications.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
            <article className="glass list-card">
              <h3>Achievements &amp; Education</h3>
              <ul>
                {achievements.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          </div>
        </section>

        <section className="section" id="contact" aria-labelledby="contact-heading">
          <div className="glass contact">
            <p className="eyebrow">Open to Work</p>
            <h2 id="contact-heading">Let&apos;s build something useful.</h2>
            <p>
              I am open to junior software engineering, full-stack and AI/automation
              roles, as well as paid internships — remote, or based in Hyderabad,
              Pakistan. If you are building a web product, an AI feature or an
              automation workflow, I would love to hear about it.
            </p>
            <div className="salary" aria-label="Expected compensation ranges">
              <span>Pakistan roles · PKR 70,000–100,000/month (negotiable)</span>
              <span>Remote contract · USD 8–12/hour</span>
            </div>
            <div className="actions">
              <a className="btn btn-primary" href="mailto:sneharani817@gmail.com">
                sneharani817@gmail.com
              </a>
              <a className="btn" href="https://github.com/Sineha123" target="_blank" rel="noreferrer">
                github.com/Sineha123
              </a>
              <a
                className="btn"
                href="https://www.linkedin.com/in/sineha-kumari-050a63265"
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn Profile
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div>© 2026 Sineha Kumari · Software Engineer | Full-Stack Developer | AI &amp; Automation</div>
        <div>
          Hyderabad, Sindh, Pakistan ·{" "}
          <a href="mailto:sneharani817@gmail.com">sneharani817@gmail.com</a>
        </div>
      </footer>
    </div>
  );
}
