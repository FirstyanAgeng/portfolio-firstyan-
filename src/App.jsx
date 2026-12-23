import { useEffect, useRef, useState } from "react";
import "./App.css";
import airosThumb from "./assets/airos .png";
import educourseThumb from "./assets/educourse.png";
import erpkitaThumb from "./assets/erpkita .png";
import gizihubThumb from "./assets/gizihub.png";
import ipusnasThumb from "./assets/ipusnas.png";
import jhlThumb from "./assets/jhl.png";
import lezzaThumb from "./assets/lezza.id.png";
import talentThumb from "./assets/talent.png";
import trijayaThumb from "./assets/trijaya .png";
import cvPdf from "./CV Firstyan Ageng Maulana - Updated.pdf";

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Work", href: "#work" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

const WHATSAPP_URL = "https://wa.me/6281329877494";
const EMAIL_URL = "mailto:firztyan@gmail.com";
const LINKEDIN_URL = "https://linkedin.com/in/firstyan-ageng";
const GITHUB_URL = "https://github.com/FirstyanAgeng";
const CERTS_URL =
  "https://drive.google.com/drive/folders/16blPnTZ79gWgVCLyKuEAAD9wdvgXEBdu?usp=sharing";

const HERO_STATS = [
  { value: "4+", label: "Years building production software" },
  { value: "2M+", label: "Users impacted via iPusnas" },
  { value: "ERP", label: "HRIS, DMS & multi-tenant SaaS" },
  { value: "AI", label: "Gemini workflows & integrations" },
];

const PRINCIPLES = [
  "01 / Reliable delivery",
  "02 / Clear architecture",
  "03 / Performance-minded",
  "04 / Business-aware engineering",
];

const SKILLS = [
  {
    index: "01",
    category: "Frontend & Apps",
    items: [
      "React.js",
      "Vue",
      "Nuxt.js",
      "Next.js",
      "TypeScript",
      "JavaScript (ES6+)",
      "React Native",
      "Flutter",
      "Tailwind CSS",
      "shadcn/ui",
      "Ant Design",
      "HTML5/CSS3",
    ],
  },
  {
    index: "02",
    category: "Backend & APIs",
    items: [
      "Node.js",
      "Express.js",
      "Golang",
      "Rust",
      "REST APIs",
      "GraphQL",
      "RBAC",
      "Django",
      "Laravel",
    ],
  },
  {
    index: "03",
    category: "AI & Integrations",
    items: [
      "Gemini AI Integration",
      "LLM Prompt & Workflow Engineering",
      "AI-Assisted Development (Cursor, Claude Code)",
      "Tilaka.id e-Meterai API",
    ],
  },
  {
    index: "04",
    category: "Database & Cloud",
    items: [
      "PostgreSQL",
      "MySQL",
      "MongoDB",
      "Redis",
      "Google Cloud Platform (GCP)",
      "AWS",
      "Docker",
      "Git",
      "CI/CD",
      "Jest",
      "Figma",
    ],
  },
];

const EXPERIENCES = [
  {
    company: "Lezza.id",
    role: "Full Stack Developer",
    period: "Aug 2026 – Oct 2026",
    stack: "Next.js, TypeScript, Golang, REST APIs, Figma",
    points: [
      "Led the end-to-end UI/UX revamp of the corporate web platform, translating Figma prototypes into responsive, SEO-optimized Next.js and TypeScript applications.",
      "Enhanced the internal Distribution Management System (DMS / ERP) across Next.js frontend interfaces and Golang backend microservices, streamlining REST API supply chain workflows.",
    ],
  },
  {
    company: "Vylera Labs (Google-backed AI Startup)",
    role: "Full Stack Developer",
    period: "May 2026 – Aug 2026",
    stack: "Next.js, TypeScript, Gemini AI, GCP, Tilaka.id API",
    points: [
      "Architected Vylera Talent AI HRIS end-to-end using Next.js, TypeScript, Gemini AI, and GCP, delivering AI-assisted HR workflows, automated attendance tracking, and granular RBAC across four roles.",
      "Maintained and enhanced Signaja (digital signature & e-Meterai platform integrated with Tilaka.id) and JHL Collections (jhlcollections.com) hotel booking platform and CMS portal on GCP.",
    ],
  },
  {
    company: "PT Satu Visi Raya",
    role: "Software Engineer",
    period: "Jun 2025 – Feb 2026",
    stack: "React.js, Next.js, TypeScript, Express.js, PostgreSQL, Jest",
    points: [
      "Engineered enterprise ERP platforms including MBGPro (Makan Bergizi Gratis) and ERP Kita (multi-tenant SaaS) using React.js, Next.js, TypeScript, Express.js, and PostgreSQL with Jest test coverage.",
      "Built commercial web applications (Airos.id, Trijaya Tissue, Mr Ready) and delivered a full-stack Point of Sale (POS) system with billing and payment workflows for BAW Games.",
    ],
  },
  {
    company: "Aksaramaya.id",
    role: "Frontend Developer",
    period: "Feb 2024 – May 2025",
    stack: "React.js, Next.js, TypeScript, GraphQL, Golang APIs",
    points: [
      "Built and maintained core web features for iPusnas (2M+ active users) using React.js, Next.js, and TypeScript, improving load performance by 20–30% via GraphQL optimization and low-bandwidth caching.",
      "Collaborated on backend migration from Node.js (Express.js) to Golang, refactoring frontend API layers to sustain high availability under heavy concurrent traffic.",
    ],
  },
  {
    company: "Educourse.id",
    role: "Full Stack Developer",
    period: "Aug 2023 – Jan 2024",
    stack: "React.js, Next.js, TypeScript, Django, Flutter, React Native",
    points: [
      "Built Educourse.id LMS and CMS web platforms using React.js, Next.js, TypeScript, and Django, delivering responsive course workflows and admin content management.",
      "Developed an internal GPS-based employee attendance system alongside cross-platform mobile apps in Flutter and React Native (Sevilla Digital Apps residential & IPL billing platform).",
    ],
  },
  {
    company: "Infinite Learning",
    role: "Full Stack Developer",
    period: "Sep 2022 – Jan 2023",
    stack: "React.js, TypeScript, Node.js, Express.js, Docker, Redis",
    points: [
      "Developed React.js and TypeScript frontend modules for community and healthcare web prototypes integrated with Node.js (Express.js) REST APIs.",
      "Containerized backend services with Docker, implemented Redis caching for faster API responses, and collaborated via structured Git code review workflows.",
    ],
  },
];

const PROJECTS = [
  {
    title: "Lezza.id",
    subtitle: "Corporate Web & DMS/ERP",
    link: "https://lezza.id",
    thumbnail: lezzaThumb,
    description:
      "Revamp UI/UX end-to-end platform korporat dengan Next.js & TypeScript serta pengembangan sistem DMS/ERP internal berbasis Golang.",
  },
  {
    title: "Vylera Talent AI",
    subtitle: "Gemini AI HRIS Platform",
    link: null,
    thumbnail: talentThumb,
    description:
      "Platform HRIS berbasis Gemini AI di GCP dengan alur kerja HR otomatis, pelacakan absensi, dan kontrol akses RBAC empat peran.",
  },
  {
    title: "JHL Collection",
    subtitle: "Hotel Booking & CMS Portal",
    link: "https://jhlcollections.com",
    thumbnail: jhlThumb,
    description:
      "Pengembangan platform pemesanan hotel dan portal CMS JHL Collection di Google Cloud Platform (GCP) dengan UI responsif.",
  },
  {
    title: "ERPKita",
    subtitle: "Multi-Tenant ERP SaaS",
    link: "https://erpkita.vercel.app",
    thumbnail: erpkitaThumb,
    description:
      "Platform ERP SaaS dengan 12+ modul bisnis, real-time dashboard, dan workflow automation berbasis React, Next.js, Express, & PostgreSQL.",
  },
  {
    title: "MBGPro",
    subtitle: "Makan Bergizi Gratis ERP",
    link: "https://gizihub.vercel.app",
    thumbnail: gizihubThumb,
    description:
      "Sistem ERP untuk manajemen operasional dan monitoring data program Makan Bergizi Gratis dengan Next.js, Express.js, dan PostgreSQL.",
  },
  {
    title: "Trijaya Tissue",
    subtitle: "Corporate Web & Catalog",
    link: "https://trijayatissue.com",
    thumbnail: trijayaThumb,
    description:
      "Website korporat modern untuk memperkuat branding digital Trijaya Tissue melalui profil perusahaan dan katalog produk.",
  },
  {
    title: "Airos.id",
    subtitle: "Product Landing Page",
    link: "https://airos.id",
    thumbnail: airosThumb,
    description:
      "Landing page produk yang responsif dan ringkas untuk memperkenalkan layanan Airos kepada calon pelanggan secara efektif.",
  },
  {
    title: "Educourse.id",
    subtitle: "STEM Learning LMS & CMS",
    link: "https://educourse.id",
    thumbnail: educourseThumb,
    description:
      "Platform edukasi digital LMS dan CMS berbasis Next.js, TypeScript, dan Django untuk alur belajar interaktif dan manajemen konten.",
  },
  {
    title: "iPusnas",
    subtitle: "National Digital Library",
    link: "https://ipusnas2.perpusnas.go.id",
    thumbnail: ipusnasThumb,
    description:
      "Perpustakaan digital Perpusnas RI (2M+ pengguna aktif) dengan optimasi performa 20–30% melalui GraphQL dan low-bandwidth caching.",
  },
];

const CERTS = [
  "Red Hat System Administration I (RH124) – Red Hat Enterprise Linux",
  "Full Stack Engineer Certification – Educourse, 2024",
  "Certified Web Development – Infinite Learning, 2023",
];

const CONTACT_ITEMS = [
  {
    label: "Email",
    value: "firztyan@gmail.com",
    href: EMAIL_URL,
  },
  {
    label: "WhatsApp",
    value: "+62 813-2987-7494",
    href: WHATSAPP_URL,
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/firstyan-ageng",
    href: LINKEDIN_URL,
  },
  {
    label: "GitHub",
    value: "github.com/FirstyanAgeng",
    href: GITHUB_URL,
  },
];

function Reveal({ children, className = "", delayMs = 0 }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.14 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delayMs}ms` }}
      className={`reveal ${visible ? "is-visible" : ""} ${className}`}
    >
      {children}
    </div>
  );
}

function SectionHeading({ eyebrow, title }) {
  return (
    <Reveal className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.24em] text-neutral-500">
          <span className="mr-2 text-emerald-400">//</span>
          {eyebrow}
        </p>
        <h2 className="mt-3 text-3xl font-black tracking-tight text-white sm:text-4xl">
          {title}
        </h2>
      </div>
      <div className="h-px flex-1 bg-white/10 sm:ml-8" />
    </Reveal>
  );
}

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-black/85 backdrop-blur-xl">
      <div className="site-container flex items-center justify-between py-4">
        <a href="#about" className="flex items-center gap-3 text-white group">
          <span className="grid h-10 w-10 place-items-center border border-white/15 bg-white text-sm font-black tracking-[0.22em] text-black transition-colors group-hover:bg-emerald-400">
            FA
          </span>
          <span className="hidden font-mono text-xs font-semibold uppercase tracking-[0.3em] text-neutral-300 sm:inline">
            Software Engineer
          </span>
        </a>

        <nav className="hidden items-center gap-7 text-sm text-neutral-500 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="transition-colors hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={EMAIL_URL}
            className="inline-flex items-center border border-white bg-white px-4 py-2 text-sm font-bold text-black transition-all hover:-translate-y-0.5 hover:bg-black hover:text-white"
          >
            Hire Me
          </a>

          <button
            type="button"
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
            className="grid h-9 w-9 place-items-center border border-white/15 bg-white/[0.03] text-white transition-colors hover:border-white lg:hidden"
          >
            <span className="font-mono text-xs">{menuOpen ? "✕" : "≡"}</span>
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav className="border-t border-white/10 bg-black px-6 py-4 lg:hidden">
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="font-mono text-xs uppercase tracking-[0.2em] text-neutral-400 transition-colors hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section id="about" className="section-pad pb-10 pt-14 sm:pt-20">
      <div className="site-container grid items-center gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:gap-14">
        <div className="w-full min-w-0">
          <span className="inline-flex items-center gap-2.5 border border-white/15 bg-white/[0.04] px-4 py-2 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-neutral-300">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            Full Stack Engineer
          </span>

          <h1 className="mt-7 max-w-4xl text-5xl font-black leading-[0.98] tracking-tight text-white sm:text-6xl lg:text-7xl">
            Firstyan Ageng <span className="text-neutral-400">Maulana</span>
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-neutral-300 sm:text-xl">
            Full Stack Software Engineer with 4 years of experience building
            scalable web and cross-platform apps, ERP/HRIS systems, and national
            platforms like iPusnas (2M+ users).
          </p>

          <p className="mt-4 max-w-2xl text-base leading-7 text-neutral-500">
            Skilled in React.js, Next.js, TypeScript, React Native/Flutter,
            Node.js, Golang, PostgreSQL, and practical Gemini AI integration —
            focused on clean execution and measurable business impact.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={EMAIL_URL}
              className="inline-flex items-center border border-white bg-white px-5 py-3 text-sm font-black text-black transition-all hover:-translate-y-0.5 hover:bg-black hover:text-white"
            >
              Contact Me
            </a>
            <a
              href={cvPdf}
              download="CV Firstyan Ageng Maulana.pdf"
              className="inline-flex items-center gap-2 border border-emerald-400/40 bg-emerald-400/10 px-5 py-3 text-sm font-semibold text-emerald-300 transition-all hover:-translate-y-0.5 hover:border-emerald-400 hover:bg-emerald-400 hover:text-black"
            >
              Download CV
            </a>
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center border border-white/15 bg-transparent px-5 py-3 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:border-white hover:bg-white hover:text-black"
            >
              LinkedIn
            </a>
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center border border-white/15 bg-transparent px-5 py-3 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:border-white hover:bg-white hover:text-black"
            >
              GitHub
            </a>
          </div>
        </div>

        {/* Right architectural showcase panel */}
        <div className="panel panel-interactive overflow-hidden p-5 sm:p-6">
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 bg-emerald-400" />
              <span className="font-mono text-xs uppercase tracking-[0.24em] text-neutral-400">
                Current Focus
              </span>
            </div>
            <span className="font-mono text-xs text-neutral-500">
              Indonesia · Remote / Hybrid
            </span>
          </div>

          <p className="mt-4 text-base leading-7 text-neutral-200">
            Building reliable full-stack systems, enterprise ERP &amp; AI
            workflows that ship cleanly and perform at scale.
          </p>

          <div className="mt-5 grid grid-cols-2 gap-3">
            {HERO_STATS.map((stat) => (
              <div
                key={stat.label}
                className="border border-white/10 bg-black p-4 transition-colors hover:border-white/30"
              >
                <div className="text-2xl font-black tracking-tight text-white sm:text-3xl">
                  {stat.value}
                </div>
                <div className="mt-1.5 text-xs leading-5 text-neutral-500">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-4 font-mono text-xs text-neutral-500">
            <span>firztyan@gmail.com</span>
            <span>+62 813-2987-7494</span>
          </div>
        </div>
      </div>

      {/* Bottom architectural principle bar */}
      <div className="site-container mt-12">
        <div className="grid border-y border-white/10 md:grid-cols-4">
          {PRINCIPLES.map((item) => (
            <div
              key={item}
              className="border-b border-white/10 px-4 py-4 font-mono text-xs uppercase tracking-[0.18em] text-neutral-400 last:border-b-0 md:border-b-0 md:border-r last:md:border-r-0"
            >
              {item}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" className="section-pad">
      <div className="site-container">
        <SectionHeading eyebrow="What I work with" title="Technical Skills" />

        <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {SKILLS.map((group, idx) => (
            <Reveal key={group.category} delayMs={idx * 70}>
              <article className="panel panel-interactive h-full p-5 hover:-translate-y-1">
                <div className="flex items-center justify-between">
                  <h3 className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-white">
                    {group.category}
                  </h3>
                  <span className="font-mono text-xs text-emerald-400/80">
                    {group.index}
                  </span>
                </div>

                <ul className="mt-5 flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <li
                      key={skill}
                      className="border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-neutral-300 transition-colors hover:border-white/30 hover:text-white"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" className="section-pad">
      <div className="site-container">
        <SectionHeading eyebrow="Career timeline" title="Experience" />

        <div className="relative mt-8 space-y-4">
          <div className="absolute left-4 top-2 hidden h-[calc(100%-8px)] w-px bg-white/15 sm:block" />

          {EXPERIENCES.map((exp, idx) => (
            <Reveal key={`${exp.company}-${exp.period}`} delayMs={idx * 60}>
              <article className="relative sm:pl-12">
                <span
                  className={`absolute left-[9px] top-6 hidden h-3 w-3 border sm:block ${
                    idx === 0
                      ? "border-emerald-400 bg-emerald-400/30 shadow-[0_0_0_6px_rgba(52,211,153,0.12)]"
                      : "border-white bg-black shadow-[0_0_0_6px_rgba(255,255,255,0.06)]"
                  }`}
                />

                <div className="panel panel-interactive p-5 sm:p-6">
                  <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                    <div>
                      <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-neutral-400">
                        {exp.company}
                      </p>
                      <h3 className="mt-2 text-2xl font-black text-white">
                        {exp.role}
                      </h3>
                    </div>

                    <div className="border border-white/10 bg-white/[0.03] px-4 py-3 text-xs lg:max-w-md">
                      <p className="font-mono font-semibold text-white">
                        {exp.period}
                      </p>
                      <p className="mt-1 text-neutral-500">{exp.stack}</p>
                    </div>
                  </div>

                  <ul className="mt-5 space-y-3">
                    {exp.points.map((pt, i) => (
                      <li
                        key={i}
                        className="flex gap-3 text-sm leading-7 text-neutral-300"
                      >
                        <span className="mt-2.5 h-1.5 w-1.5 shrink-0 bg-emerald-400" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Portfolio() {
  return (
    <section id="work" className="section-pad">
      <div className="site-container">
        <SectionHeading eyebrow="Selected product work" title="Portfolio" />

        <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {PROJECTS.map((project, idx) => (
            <Reveal key={project.title} delayMs={(idx % 3) * 70}>
              <article className="group panel panel-interactive flex h-full flex-col overflow-hidden p-4 hover:-translate-y-1.5">
                <div className="overflow-hidden border border-white/10 bg-neutral-950">
                  <img
                    src={project.thumbnail}
                    alt={`${project.title} thumbnail`}
                    className="h-48 w-full object-cover grayscale contrast-110 transition duration-500 group-hover:scale-105 group-hover:grayscale-0"
                  />
                </div>

                <div className="mt-4 flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-xl font-black text-white">
                      {project.title}
                    </h3>
                    <p className="mt-1 font-mono text-xs text-neutral-400">
                      {project.subtitle}
                    </p>
                  </div>

                  {project.link ? (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noreferrer"
                      className="shrink-0 border border-white/15 bg-white px-3 py-1.5 text-xs font-bold text-black transition-colors hover:border-white hover:bg-black hover:text-white"
                    >
                      Live ↗
                    </a>
                  ) : (
                    <span className="shrink-0 border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs font-semibold text-neutral-500">
                      On request
                    </span>
                  )}
                </div>

                <p className="mt-3 text-sm leading-7 text-neutral-400">
                  {project.description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Education() {
  return (
    <section id="education" className="section-pad">
      <div className="site-container">
        <SectionHeading
          eyebrow="Background"
          title="Education & Certifications"
        />

        <div className="mt-8 grid gap-4 lg:grid-cols-[0.95fr_1.05fr]">
          <Reveal>
            <article className="panel panel-interactive h-full p-6">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-neutral-400">
                Education
              </p>
              <h3 className="mt-3 text-2xl font-bold text-white">
                Bachelor&apos;s Degree in Informatics (S.Kom.)
              </h3>
              <p className="mt-2 text-neutral-400">
                Universitas Amikom Purwokerto
              </p>
              <p className="mt-2 font-mono text-xs text-neutral-500">
                2020 – 2025
              </p>
            </article>
          </Reveal>

          <Reveal delayMs={80}>
            <article className="panel panel-interactive h-full p-6">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-neutral-400">
                CV &amp; Certifications
              </p>
              <ul className="mt-4 space-y-3">
                <li className="flex gap-3 text-sm leading-7 text-neutral-300">
                  <span className="mt-2.5 h-1.5 w-1.5 shrink-0 bg-emerald-400" />
                  <a
                    href={cvPdf}
                    download="CV Firstyan Ageng Maulana.pdf"
                    className="transition-colors hover:text-emerald-300 hover:underline"
                  >
                    Curriculum Vitae (CV) – Firstyan Ageng Maulana (PDF)
                  </a>
                </li>
                {CERTS.map((cert) => (
                  <li
                    key={cert}
                    className="flex gap-3 text-sm leading-7 text-neutral-300"
                  >
                    <span className="mt-2.5 h-1.5 w-1.5 shrink-0 bg-emerald-400" />
                    <span>{cert}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={cvPdf}
                  download="CV Firstyan Ageng Maulana.pdf"
                  className="inline-flex border border-emerald-400/40 bg-emerald-400/10 px-5 py-3 text-sm font-semibold text-emerald-300 transition-all hover:-translate-y-0.5 hover:border-emerald-400 hover:bg-emerald-400 hover:text-black"
                >
                  Download CV
                </a>
                <a
                  href={CERTS_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex border border-white bg-white px-5 py-3 text-sm font-black text-black transition-all hover:-translate-y-0.5 hover:bg-black hover:text-white"
                >
                  CV &amp; Certificate
                </a>
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="section-pad pb-16">
      <div className="site-container">
        <Reveal>
          <div className="panel overflow-hidden p-6 sm:p-8">
            <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
              <div>
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-emerald-400">
                  // Contact
                </p>
                <h2 className="mt-3 text-3xl font-black text-white sm:text-4xl">
                  Open to roles focused on product quality and disciplined
                  delivery.
                </h2>
                <p className="mt-4 max-w-2xl text-base leading-7 text-neutral-400">
                  If you need someone who can move between frontend, backend,
                  and system thinking while keeping stakeholder communication
                  clear, let&apos;s connect.
                </p>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {CONTACT_ITEMS.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    target={item.href.startsWith("http") ? "_blank" : undefined}
                    rel={
                      item.href.startsWith("http") ? "noreferrer" : undefined
                    }
                    className="group border border-white/10 bg-white/[0.03] px-4 py-4 text-sm font-semibold text-white transition-colors hover:border-white hover:bg-white hover:text-black"
                  >
                    {item.label}
                    <span className="mt-1.5 block truncate font-mono text-xs text-neutral-500 transition-colors group-hover:text-neutral-700">
                      {item.value}
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black py-8">
      <div className="site-container flex flex-col gap-3 text-sm text-neutral-600 sm:flex-row sm:items-center sm:justify-between">
        <p>
          © 2026{" "}
          <span className="text-neutral-300 font-medium">
            Firstyan Ageng Maulana
          </span>
        </p>
        <p className="font-mono text-xs">
          Built for software engineering, ERP systems &amp; production web apps.
        </p>
      </div>
    </footer>
  );
}

function App() {
  return (
    <div className="page-shell min-h-screen text-neutral-50 font-sans">
      <Navbar />
      <main>
        <Hero />
        <Skills />
        <Experience />
        <Portfolio />
        <Education />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
