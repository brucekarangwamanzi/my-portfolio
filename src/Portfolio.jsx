import React, { useEffect, useMemo, useState } from "react";
import {
  Code,
  Cpu,
  Database,
  Globe,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  Menu,
  Moon,
  Sun,
} from "lucide-react";

const projects = [
  {
    title: "E-Commerce Platform",
    category: "Full Stack Development",
    description:
      "Built a scalable e-commerce solution with React, Node.js, and PostgreSQL. Implemented real-time inventory management and payment processing.",
    tech: ["React", "Node.js", "PostgreSQL", "Stripe"],
    year: "2024",
    link: "#",
  },
  {
    title: "Creative Portfolio CMS",
    category: "Frontend + CMS",
    description:
      "Designed a headless CMS-driven portfolio with smooth animations, dynamic content blocks, and SEO-friendly routing.",
    tech: ["Next.js", "TypeScript", "Sanity", "Tailwind CSS"],
    year: "2023",
    link: "#",
  },
  {
    title: "Realtime Analytics Dashboard",
    category: "Data Visualization",
    description:
      "Shipped a realtime KPI dashboard with websocket updates, alerting workflows, and customizable report exports.",
    tech: ["React", "D3.js", "Node.js", "Redis"],
    year: "2023",
    link: "#",
  },
  {
    title: "Fintech Onboarding Suite",
    category: "Product Engineering",
    description:
      "Implemented secure onboarding flows, KYC integrations, and modular form experiences for a fintech startup.",
    tech: ["Vue.js", "Python", "PostgreSQL", "AWS"],
    year: "2022",
    link: "#",
  },
];

const skills = {
  Frontend: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Vue.js"],
  Backend: ["Node.js", "Python", "PostgreSQL", "MongoDB", "Redis"],
  Tools: ["Git", "Docker", "AWS", "Figma", "Jest"],
};

export default function Portfolio() {
  const [theme, setTheme] = useState("dark");
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const storedTheme = sessionStorage.getItem("theme");
    if (storedTheme) {
      setTheme(storedTheme);
    } else {
      setTheme("dark");
    }
  }, []);

  useEffect(() => {
    sessionStorage.setItem("theme", theme);
  }, [theme]);

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;
      const current = document.documentElement.scrollTop;
      setScrollProgress(totalScroll > 0 ? (current / totalScroll) * 100 : 0);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const sections = document.querySelectorAll("section[data-section]");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.getAttribute("data-section"));
          }
        });
      },
      { threshold: 0.4 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const floatingIcons = useMemo(
    () => [
      { Icon: Code, top: "12%", left: "8%", size: 36, delay: "0s" },
      { Icon: Cpu, top: "28%", left: "78%", size: 40, delay: "2s" },
      { Icon: Database, top: "62%", left: "12%", size: 44, delay: "4s" },
      { Icon: Globe, top: "72%", left: "70%", size: 38, delay: "6s" },
      { Icon: Code, top: "45%", left: "50%", size: 46, delay: "8s" },
      { Icon: Cpu, top: "18%", left: "52%", size: 34, delay: "10s" },
    ],
    []
  );

  const navLinks = [
    { id: "home", label: "Home" },
    { id: "work", label: "Work" },
    { id: "about", label: "About" },
    { id: "contact", label: "Contact" },
  ];

  const isDark = theme === "dark";

  return (
    <>
      <style>{`
        @import url("https://fonts.googleapis.com/css2?family=Libre+Baskerville:wght@400;700&family=Source+Sans+3:wght@300;400;500;600;700&display=swap");

        :root {
          --background-dark: #000000;
          --text-dark: #ffffff;
          --accent: #d4af37;
          --accent-glow: rgba(212, 175, 55, 0.3);
          --background-light: #fafafa;
          --text-light: #0a0a0a;
          --gray-light: #71717a;
          scroll-behavior: smooth;
        }

        .theme-root {
          font-family: "Source Sans 3", sans-serif;
          transition: background 0.5s ease, color 0.5s ease;
          min-height: 100vh;
        }

        .theme-root[data-theme="dark"] {
          background: var(--background-dark);
          color: var(--text-dark);
        }

        .theme-root[data-theme="light"] {
          background: var(--background-light);
          color: var(--text-light);
        }

        .serif {
          font-family: "Libre Baskerville", serif;
        }

        .nav-link {
          position: relative;
          padding-bottom: 4px;
        }

        .muted-text {
          color: rgba(255, 255, 255, 0.7);
        }

        .muted-text-soft {
          color: rgba(255, 255, 255, 0.5);
        }

        .border-subtle {
          border-color: rgba(255, 255, 255, 0.1);
        }

        .theme-root[data-theme="light"] .muted-text {
          color: rgba(10, 10, 10, 0.7);
        }

        .theme-root[data-theme="light"] .muted-text-soft {
          color: rgba(10, 10, 10, 0.5);
        }

        .theme-root[data-theme="light"] .border-subtle {
          border-color: rgba(10, 10, 10, 0.1);
        }

        .nav-link::after {
          content: "";
          position: absolute;
          width: 0;
          height: 2px;
          left: 0;
          bottom: -4px;
          background: var(--accent);
          transition: width 0.3s ease;
        }

        .nav-link:hover::after,
        .nav-link.active::after {
          width: 100%;
        }

        .fade-in {
          opacity: 0;
          transform: translateY(20px);
          animation: fadeUp 0.8s ease-out forwards;
        }

        .fade-delay-1 {
          animation-delay: 0.2s;
        }

        .fade-delay-2 {
          animation-delay: 0.4s;
        }

        .fade-delay-3 {
          animation-delay: 0.6s;
        }

        @keyframes fadeUp {
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .floating-icon {
          position: absolute;
          opacity: 0.1;
          animation: float 20s ease-in-out infinite;
        }

        @keyframes float {
          0% {
            transform: translateY(0) translateX(0);
          }
          50% {
            transform: translateY(-24px) translateX(12px);
          }
          100% {
            transform: translateY(0) translateX(0);
          }
        }

        .grid-overlay {
          position: fixed;
          inset: 0;
          pointer-events: none;
          background-image: linear-gradient(
              rgba(212, 175, 55, 0.03) 1px,
              transparent 1px
            ),
            linear-gradient(90deg, rgba(212, 175, 55, 0.03) 1px, transparent 1px);
          background-size: 50px 50px;
          z-index: 0;
        }

        .glow-text {
          text-shadow: 0 0 20px var(--accent-glow);
        }

        .glow-card {
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2),
            0 0 24px rgba(212, 175, 55, 0.18);
        }

        .project-card {
          transition: transform 0.4s cubic-bezier(0.4, 0, 0.2, 1),
            border-color 0.4s ease, box-shadow 0.4s ease,
            background-color 0.4s ease;
        }

        .project-card:hover {
          transform: translateY(-4px);
          border-color: var(--accent);
          box-shadow: 0 14px 30px rgba(212, 175, 55, 0.25);
        }

        .tag {
          transition: transform 0.3s ease, background 0.3s ease,
            color 0.3s ease, box-shadow 0.3s ease;
        }

        .tag:hover {
          transform: translateY(-2px);
          background: var(--accent);
          color: #000;
          box-shadow: 0 10px 18px rgba(212, 175, 55, 0.3);
        }

        .social-link {
          transition: transform 0.3s ease, color 0.3s ease;
        }

        .social-link:hover {
          color: var(--accent);
          transform: scale(1.1);
        }

        .btn {
          position: relative;
          overflow: hidden;
          transition: transform 0.3s ease, color 0.3s ease,
            background 0.3s ease, border-color 0.3s ease,
            box-shadow 0.3s ease;
        }

        .btn::after {
          content: "";
          position: absolute;
          top: 50%;
          left: 50%;
          width: 0;
          height: 0;
          background: rgba(212, 175, 55, 0.3);
          border-radius: 999px;
          transform: translate(-50%, -50%);
          transition: width 0.6s ease, height 0.6s ease, opacity 0.6s ease;
          opacity: 0;
        }

        .btn:hover::after {
          width: 200%;
          height: 200%;
          opacity: 1;
        }

        .scroll-indicator {
          position: fixed;
          top: 0;
          left: 0;
          height: 3px;
          background: linear-gradient(90deg, var(--accent), #b8962c);
          box-shadow: 0 0 12px rgba(212, 175, 55, 0.4);
          z-index: 60;
          transition: width 0.2s ease-out;
        }

        @media (max-width: 768px) {
          .nav-links {
            position: absolute;
            top: 100%;
            left: 0;
            right: 0;
            background: rgba(0, 0, 0, 0.95);
            padding: 16px 24px;
            border-bottom: 1px solid rgba(255, 255, 255, 0.1);
            display: grid;
            gap: 12px;
          }

          .nav-links.light {
            background: rgba(250, 250, 250, 0.95);
            border-bottom: 1px solid rgba(0, 0, 0, 0.08);
          }
        }
      `}</style>

      <div className="theme-root" data-theme={theme}>
        <div className="scroll-indicator" style={{ width: `${scrollProgress}%` }} />

        {isDark && (
          <>
            <div className="grid-overlay" />
            <div className="fixed inset-0 pointer-events-none z-0">
              {floatingIcons.map(({ Icon, top, left, size, delay }, index) => (
                <Icon
                  key={`${top}-${left}-${index}`}
                  className="floating-icon text-[var(--accent)]"
                  style={{ top, left, fontSize: size, animationDelay: delay }}
                />
              ))}
            </div>
          </>
        )}

        <header className="fixed top-0 left-0 w-full z-50 backdrop-blur-md">
          <nav
            className={`mx-auto flex items-center justify-between px-6 py-4 border-b ${
              isDark ? "border-subtle bg-black/60" : "border-subtle bg-white/70"
            }`}
          >
            <a
              href="#home"
              className="serif text-xl tracking-[0.25em] text-[var(--accent)]"
            >
              KMB
            </a>
            <div className="hidden md:flex items-center gap-8 text-sm">
              {navLinks.map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  className={`nav-link ${
                    activeSection === link.id ? "active text-[var(--accent)]" : ""
                  }`}
                >
                  {link.label}
                </a>
              ))}
            </div>
            <div className="flex items-center gap-3">
              <button
                type="button"
                className="btn rounded-full border px-3 py-2"
                aria-label="Toggle theme"
                onClick={() => setTheme((prev) => (prev === "dark" ? "light" : "dark"))}
              >
                {isDark ? <Sun size={18} /> : <Moon size={18} />}
              </button>
              <button
                type="button"
                className="md:hidden btn rounded-full border px-3 py-2"
                aria-label="Toggle menu"
                onClick={() => setMenuOpen((prev) => !prev)}
              >
                <Menu size={18} />
              </button>
            </div>
          </nav>
          {menuOpen && (
            <div className={`nav-links md:hidden ${isDark ? "" : "light"}`}>
              {navLinks.map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  className={`nav-link ${
                    activeSection === link.id ? "active text-[var(--accent)]" : ""
                  }`}
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </a>
              ))}
            </div>
          )}
        </header>

        <main className="relative z-10 pt-24">
          <section
            id="home"
            data-section="home"
            className="min-h-screen flex items-center px-6 md:px-16"
          >
            <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] items-center w-full">
              <div className="space-y-6">
                <p className="uppercase tracking-[0.35em] text-xs text-[var(--accent)] fade-in fade-delay-1">
                  Creative Developer
                </p>
                <h1 className="text-4xl md:text-6xl font-semibold serif leading-tight fade-in fade-delay-2">
                  Karangwa Manzi{" "}
                  <span className="text-[var(--accent)] glow-text">Bruce</span>
                </h1>
                <p className="text-base md:text-lg muted-text max-w-xl fade-in fade-delay-3">
                  Full-stack developer focused on building elegant, performant digital
                  experiences. I blend engineering precision with creative storytelling
                  to help teams ship memorable products.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <a
                    href="#work"
                    className="btn inline-flex items-center justify-center px-6 py-3 rounded-full bg-[var(--accent)] text-black font-semibold shadow-lg"
                  >
                    View Work
                  </a>
                  <a
                    href="#contact"
                    className="btn inline-flex items-center justify-center px-6 py-3 rounded-full border border-[var(--accent)] text-[var(--accent)]"
                  >
                    Get in Touch
                  </a>
                </div>
              </div>
              <div
                className={`rounded-3xl p-8 border border-subtle glow-card ${
                  isDark
                    ? "bg-gradient-to-br from-[var(--accent)]/20 via-black/40 to-black/80"
                    : "bg-gradient-to-br from-[var(--accent)]/15 via-white to-white/80"
                }`}
              >
                <div className="flex items-center justify-center h-40">
                  <Code size={80} className="text-[var(--accent)]" />
                </div>
                <div className="text-center space-y-3">
                  <h3 className="serif text-2xl glow-text">Building the Future</h3>
                  <p className="text-sm muted-text">
                    Crafting scalable products with thoughtful design.
                  </p>
                </div>
                <div className="flex items-center justify-center gap-6 mt-8">
                  <a
                    className="social-link"
                    href="https://github.com/brucekarangwamanzi"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub"
                  >
                    <Github size={20} />
                  </a>
                  <a
                    className="social-link"
                    href="https://www.linkedin.com/in/karangwa-manzi-bruce-351088281/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                  >
                    <Linkedin size={20} />
                  </a>
                  <a
                    className="social-link"
                    href="mailto:manzibruce67@gmail.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Email"
                  >
                    <Mail size={20} />
                  </a>
                </div>
              </div>
            </div>
          </section>

          <section
            id="work"
            data-section="work"
            className="px-6 md:px-16 py-20"
          >
            <div className="max-w-5xl mx-auto space-y-8">
              <div>
                <h2 className="serif text-3xl md:text-4xl glow-text">
                  Selected Work
                </h2>
                <p className="muted-text max-w-2xl mt-3">
                  A curated selection of product builds, dashboards, and creative
                  systems shipped for ambitious teams.
                </p>
              </div>
              <div className="grid gap-8 md:grid-cols-2">
                {projects.map((project) => (
                  <article
                    key={project.title}
                    className={`project-card rounded-2xl border p-6 ${
                      isDark
                        ? "border-white/10 bg-white/5"
                        : "border-black/10 bg-black/5"
                    }`}
                  >
                    <div className="flex items-center justify-between text-xs uppercase tracking-[0.2em] muted-text-soft">
                      <span>{project.year}</span>
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open ${project.title}`}
                      >
                        <ExternalLink size={16} />
                      </a>
                    </div>
                    <h3 className="serif text-2xl mt-4">{project.title}</h3>
                    <p className="text-xs uppercase tracking-[0.3em] text-[var(--accent)] mt-2">
                      {project.category}
                    </p>
                    <p className="text-sm muted-text mt-4">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-2 mt-6">
                      {project.tech.map((tech) => (
                        <span
                          key={tech}
                          className="tag text-xs px-3 py-1 rounded-full border border-subtle"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <section
            id="about"
            data-section="about"
            className="px-6 md:px-16 py-20"
          >
            <div className="max-w-5xl mx-auto grid gap-12 md:grid-cols-[1.1fr_0.9fr]">
              <div className="space-y-4 muted-text">
                <h2 className="serif text-3xl md:text-4xl glow-text">
                  About Me
                </h2>
                <p>
                  I&apos;m a full-stack developer with a passion for crafting experiences
                  that feel intuitive, fast, and inspiring. My work spans from product
                  strategy to hands-on engineering, ensuring every release is both
                  beautiful and resilient.
                </p>
                <p>
                  I collaborate closely with designers, founders, and product teams to
                  deliver solutions that scale. Whether it&apos;s building realtime
                  dashboards, ecommerce platforms, or experimental web apps, I focus on
                  clarity, performance, and thoughtful details.
                </p>
                <p>
                  When I&apos;m not coding, I&apos;m exploring new creative tools, mentoring
                  developers, or documenting workflows that help teams move faster.
                </p>
              </div>
              <div>
                <h3 className="serif text-2xl glow-text mb-4">
                  Skills &amp; Technologies
                </h3>
                <div className="space-y-6">
                  {Object.entries(skills).map(([category, items]) => (
                    <div key={category}>
                      <p className="uppercase text-xs tracking-[0.3em] text-[var(--accent)] mb-3">
                        {category}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {items.map((item) => (
                          <span
                            key={item}
                          className="tag text-xs px-3 py-1 rounded-full border border-subtle"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <section
            id="contact"
            data-section="contact"
            className="px-6 md:px-16 py-20"
          >
            <div className="max-w-3xl mx-auto text-center space-y-6">
              <h2 className="serif text-3xl md:text-4xl glow-text">
                Let&apos;s Work Together
              </h2>
              <p className="muted-text">
                Have a project in mind or looking for a developer to join your team?
                I&apos;d love to hear from you and explore how we can collaborate.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="mailto:manzibruce67@gmail.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn inline-flex items-center justify-center px-6 py-3 rounded-full bg-[var(--accent)] text-black font-semibold shadow-lg"
                >
                  Send Email
                </a>
                <a
                  href="https://www.linkedin.com/in/karangwa-manzi-bruce-351088281/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn inline-flex items-center justify-center px-6 py-3 rounded-full border border-[var(--accent)] text-[var(--accent)]"
                >
                  Connect on LinkedIn
                </a>
              </div>
              <div className="flex items-center justify-center gap-6 pt-4">
                <a
                  className="social-link"
                  href="https://github.com/brucekarangwamanzi"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                >
                  <Github size={20} />
                </a>
                <a
                  className="social-link"
                  href="https://www.linkedin.com/in/karangwa-manzi-bruce-351088281/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                >
                  <Linkedin size={20} />
                </a>
                <a
                  className="social-link"
                  href="mailto:manzibruce67@gmail.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Email"
                >
                  <Mail size={20} />
                </a>
              </div>
            </div>
          </section>
        </main>

        <footer className="border-t border-subtle px-6 md:px-16 py-8">
          <div className="max-w-5xl mx-auto flex flex-col md:flex-row md:items-center md:justify-between gap-4 text-sm muted-text-soft">
            <span>© 2026 Karangwa Manzi Bruce. All rights reserved.</span>
            <span>Designed &amp; Built with React</span>
          </div>
        </footer>
      </div>
    </>
  );
}
