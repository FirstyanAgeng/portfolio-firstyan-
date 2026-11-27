import "./App.css";
import airosThumb from "./assets/airos .png";
import educourseThumb from "./assets/educourse.png";
import erpkitaThumb from "./assets/erpkita .png";
import gizihubThumb from "./assets/gizihub.png";
import ipusnasThumb from "./assets/ipusnas.png";
import jhlThumb from "./assets/jhl.png";
import talentThumb from "./assets/talent.png";
import trijayaThumb from "./assets/trijaya .png";

const NAV_LINKS = ["About", "Skills", "Experience", "Portfolio", "Education"];

const SKILLS = {
  "Frontend & Apps": [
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
  "Backend & APIs": [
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
  "AI & Integrations": [
    "Gemini AI Integration",
    "LLM Prompt & Workflow Engineering",
    "AI-Assisted Development (Cursor, Claude Code)",
    "Tilaka.id e-Meterai API",
  ],
  "Database & Cloud": [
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
};

const EXPERIENCES = [
  {
    company: "Lezza.id",
    role: "Full Stack Developer",
    period: "Aug 2026 – Oct 2026",
    points: [
      "Led the end-to-end UI/UX revamp of the corporate web platform, translating Figma prototypes into responsive, SEO-optimized Next.js and TypeScript applications.",
      "Enhanced the internal Distribution Management System (DMS / ERP) across Next.js frontend interfaces and Golang backend microservices, streamlining REST API supply chain workflows.",
    ],
  },
  {
    company: "Vylera Labs (Google-backed AI Startup)",
    role: "Full Stack Developer",
    period: "May 2026 – Aug 2026",
    points: [
      "Architected Vylera Talent AI HRIS end-to-end using Next.js, TypeScript, Gemini AI, and GCP, delivering AI-assisted HR workflows, automated attendance tracking, and granular RBAC across four roles.",
      "Maintained and enhanced Signaja (digital signature & e-Meterai platform integrated with Tilaka.id) and JHL Collections (jhlcollections.com) hotel booking platform and CMS portal on GCP.",
    ],
  },
  {
    company: "PT Satu Visi Raya",
    role: "Software Engineer",
    period: "Jun 2025 – Feb 2026",
    points: [
      "Engineered enterprise ERP platforms including MBGPro (Makan Bergizi Gratis) and ERP Kita (multi-tenant SaaS) using React.js, Next.js, TypeScript, Express.js, and PostgreSQL with Jest test coverage.",
      "Built commercial web applications (Airos.id, Trijaya Tissue, Mr Ready) and delivered a full-stack Point of Sale (POS) system with billing and payment workflows for BAW Games.",
    ],
  },
  {
    company: "Aksaramaya.id",
    role: "Frontend Developer",
    period: "Feb 2024 – May 2025",
    points: [
      "Built and maintained core web features for iPusnas (2M+ active users) using React.js, Next.js, and TypeScript, improving load performance by 20–30% via GraphQL optimization and low-bandwidth caching.",
      "Collaborated on backend migration from Node.js (Express.js) to Golang, refactoring frontend API layers to sustain high availability under heavy concurrent traffic.",
    ],
  },
  {
    company: "Educourse.id",
    role: "Full Stack Developer",
    period: "Aug 2023 – Jan 2024",
    points: [
      "Built Educourse.id LMS and CMS web platforms using React.js, Next.js, TypeScript, and Django, delivering responsive course workflows and admin content management.",
      "Developed an internal GPS-based employee attendance system alongside cross-platform mobile apps in Flutter and React Native (Sevilla Digital Apps residential & IPL billing platform).",
    ],
  },
  {
    company: "Infinite Learning",
    role: "Full Stack Developer",
    period: "Sep 2022 – Jan 2023",
    points: [
      "Developed React.js and TypeScript frontend modules for community and healthcare web prototypes integrated with Node.js (Express.js) REST APIs.",
      "Containerized backend services with Docker, implemented Redis caching for faster API responses, and collaborated via structured Git code review workflows.",
    ],
  },
];

const CERTS = [
  "Full Stack Engineer Certification – Educourse, 2024",
  "Certified Web Development – Infinite Learning, 2023",
];

const PROJECTS = [
  {
    title: "Lezza.id — Corporate Web Revamp & DMS / ERP",
    category: "Corporate Web & Supply Chain ERP",
    tags: ["Next.js", "TypeScript", "Golang", "REST APIs", "Figma"],
    link: null,
    thumbnail: null,
    description:
      "Revamp UI/UX end-to-end untuk platform web korporat dari prototipe Figma menjadi aplikasi Next.js dan TypeScript yang responsif serta SEO-optimized, sekaligus pengembangan Distribution Management System (DMS / ERP) internal lintas frontend Next.js dan microservices Golang.",
  },
  {
    title: "Vylera Talent AI — HRIS Platform",
    link: null,
    thumbnail: talentThumb,
    description:
      "Arsitektur end-to-end platform HRIS berbasis AI menggunakan Next.js, TypeScript, Gemini AI, dan GCP dengan alur kerja HR berbantuan AI, pelacakan absensi otomatis, serta kontrol akses granular (RBAC) untuk empat peran pengguna.",
  },
  {
    title: "JHL Collection — Hotel Booking & CMS Platform",
    link: "https://jhlcollections.com",
    thumbnail: jhlThumb,
    description:
      "Pemeliharaan dan pengembangan platform pemesanan hotel serta portal CMS JHL Collection di Google Cloud Platform (GCP) untuk menghadirkan pengalaman booking yang responsif dan manajemen konten yang terstruktur.",
  },
  {
    title: "ERPKita — Integrated Multi-Tenant ERP Platform",
    link: "https://erpkita.vercel.app",
    thumbnail: erpkitaThumb,
    description:
      "Platform ERP multi-tenant SaaS terintegrasi dengan React.js, Next.js, TypeScript, Express.js, dan PostgreSQL (dilengkapi Jest test coverage) untuk 12+ modul (Finance, HR & Payroll, Production, Inventory, CRM, Procurement, Analytics) beserta real-time dashboard dan workflow automation.",
  },
  {
    title: "MBGPro — Makan Bergizi Gratis ERP System",
    link: "https://gizihub.vercel.app",
    thumbnail: gizihubThumb,
    description:
      "Platform Enterprise Resource Planning (ERP) untuk mendukung pengelolaan operasional dan data program Makan Bergizi Gratis menggunakan React.js, Next.js, TypeScript, Express.js, dan PostgreSQL dengan fitur dashboard monitoring dan modul administratif terstruktur.",
  },
  {
    title: "Trijaya Tissue — Corporate Landing Page",
    link: "https://trijayatissue.com",
    thumbnail: trijayaThumb,
    description:
      "Website landing page perusahaan untuk memperkuat kehadiran digital brand Trijaya Tissue dengan desain modern, struktur informasi yang jelas, serta penyajian profil perusahaan dan produk secara profesional.",
  },
  {
    title: "Airos.id — Product Landing Page",
    link: "https://airos.id",
    thumbnail: airosThumb,
    description:
      "Landing page untuk memperkenalkan produk dan layanan Airos kepada calon pelanggan secara efektif, dengan tampilan responsif, user experience yang baik, dan penyampaian informasi produk yang ringkas.",
  },
  {
    title: "Educourse.id — LMS, CMS & Education Platform",
    link: "https://educourse.id",
    thumbnail: educourseThumb,
    description:
      "Platform edukasi digital LMS dan CMS yang dibangun dengan React.js, Next.js, TypeScript, dan Django untuk manajemen konten admin, alur pembelajaran interaktif, serta peningkatan engagement pengguna.",
  },
  {
    title: "iPusnas iLibrary — National Digital Library System",
    link: "https://ipusnas2.perpusnas.go.id",
    thumbnail: ipusnasThumb,
    description:
      "Platform perpustakaan digital milik Perpustakaan Nasional Republik Indonesia (2M+ pengguna aktif) yang dikembangkan menggunakan React.js, Next.js, TypeScript, dan GraphQL dengan optimasi performa 20–30% serta caching untuk jaringan berkecepatan rendah.",
  },
];

function Navbar() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-gray-950/80 backdrop-blur-md border-b border-gray-800">
      <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
        <span className="text-white font-bold tracking-wide text-lg">
          F<span className="text-indigo-400">.</span>
        </span>
        <nav className="hidden sm:flex gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="text-gray-400 hover:text-white text-sm font-medium transition-colors"
            >
              {link}
            </a>
          ))}
        </nav>
        <a
          href="mailto:firztyan@gmail.com"
          className="text-sm bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded-lg font-medium transition-colors"
        >
          Hire Me
        </a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section
      id="about"
      className="min-h-screen flex items-center bg-gray-950 pt-20"
    >
      <div className="max-w-5xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <p className="text-indigo-400 font-mono text-sm mb-3 tracking-widest uppercase">
            Full Stack Software Engineer (Frontend-Focused)
          </p>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white leading-tight mb-4">
            Firstyan Ageng
            <br />
            <span className="text-indigo-400">Maulana</span>
          </h1>
          <p className="text-gray-400 text-lg mb-8 leading-relaxed">
            Frontend-focused Full Stack Software Engineer with 4 years of
            experience building scalable web and cross-platform apps, SaaS,
            ERP/HRIS systems, and national platforms like iPusnas (2M+ users).
            Skilled in React.js, Next.js, TypeScript, React Native/Flutter,
            Node.js, Golang, PostgreSQL, and practical Gemini AI integration.
          </p>
          <div className="flex flex-wrap gap-3 mb-8">
            <a
              href="https://linkedin.com/in/firstyan-ageng"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 bg-gray-800 hover:bg-gray-700 text-gray-300 text-sm px-4 py-2 rounded-lg transition-colors"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
              </svg>
              LinkedIn
            </a>
            <a
              href="https://github.com/FirstyanAgeng"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 bg-gray-800 hover:bg-gray-700 text-gray-300 text-sm px-4 py-2 rounded-lg transition-colors"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
              </svg>
              GitHub
            </a>
          </div>
          <div className="flex flex-col gap-2 text-sm text-gray-500">
            <span>📧 firztyan@gmail.com</span>
            <span>📞 +62 813-2987-7494</span>
            <span>📍 Indonesia</span>
          </div>
        </div>

        {/* Stats card */}
        <div className="grid grid-cols-2 gap-4">
          {[
            { value: "4", label: "Years Experience" },
            { value: "2M+", label: "Users Impacted" },
            { value: "ERP", label: "HRIS & DMS Built" },
            { value: "SaaS", label: "AI & Web Apps" },
          ].map(({ value, label }) => (
            <div
              key={label}
              className="bg-gray-900 border border-gray-800 rounded-2xl p-6 flex flex-col items-center justify-center text-center hover:border-indigo-700 transition-colors"
            >
              <span className="text-3xl font-extrabold text-indigo-400 mb-1">
                {value}
              </span>
              <span className="text-gray-400 text-sm">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" className="bg-gray-900 py-24">
      <div className="max-w-5xl mx-auto px-6">
        <SectionHeading title="Technical Skills" />
        <div className="grid sm:grid-cols-2 gap-6 mt-12">
          {Object.entries(SKILLS).map(([category, items]) => (
            <div
              key={category}
              className="bg-gray-950 border border-gray-800 rounded-2xl p-6 hover:border-indigo-700 transition-colors"
            >
              <h3 className="text-indigo-400 font-semibold text-sm uppercase tracking-widest mb-4">
                {category}
              </h3>
              <ul className="flex flex-wrap gap-2">
                {items.map((skill) => (
                  <li
                    key={skill}
                    className="bg-gray-800 text-gray-300 text-xs px-3 py-1 rounded-full"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" className="bg-gray-950 py-24">
      <div className="max-w-5xl mx-auto px-6">
        <SectionHeading title="Professional Experience" />
        <div className="mt-12 relative">
          {/* vertical line */}
          <div className="absolute left-4 top-2 bottom-2 w-px bg-gray-800 hidden sm:block" />
          <div className="flex flex-col gap-10">
            {EXPERIENCES.map((exp) => (
              <div key={exp.company} className="sm:pl-12 relative">
                {/* dot */}
                <span className="hidden sm:block absolute left-[13px] top-1.5 w-2.5 h-2.5 rounded-full bg-indigo-500 ring-2 ring-gray-950" />
                <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 hover:border-indigo-700/50 transition-colors">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 mb-3">
                    <div>
                      <h3 className="text-white font-bold text-lg">
                        {exp.role}
                      </h3>
                      <p className="text-indigo-400 font-medium text-sm">
                        {exp.company}
                      </p>
                    </div>
                    <span className="text-gray-500 text-xs font-mono whitespace-nowrap">
                      {exp.period}
                    </span>
                  </div>
                  <ul className="mt-3 flex flex-col gap-2">
                    {exp.points.map((pt, i) => (
                      <li
                        key={i}
                        className="flex gap-3 text-gray-400 text-sm leading-relaxed"
                      >
                        <span className="text-indigo-500 mt-1 shrink-0">▹</span>
                        {pt}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Portfolio() {
  return (
    <section id="portfolio" className="bg-gray-900 py-24">
      <div className="max-w-5xl mx-auto px-6">
        <SectionHeading title="Portfolio" />
        <div className="mt-12 grid sm:grid-cols-2 gap-6">
          {PROJECTS.map((project) => (
            <article
              key={project.title}
              className="group flex flex-col bg-gray-950 border border-gray-800 rounded-2xl p-6 hover:border-indigo-700 hover:-translate-y-1 transition-all duration-300"
            >
              <div className="overflow-hidden rounded-xl border border-gray-800">
                {project.thumbnail ? (
                  <img
                    src={project.thumbnail}
                    alt={`${project.title} thumbnail`}
                    className="w-full h-44 object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div className="w-full h-44 bg-gray-900 p-5 flex flex-col justify-between transition-transform duration-500 group-hover:scale-[1.02]">
                    <div>
                      <p className="text-white font-bold text-lg tracking-tight">
                        Lezza.id
                      </p>
                      <span className="text-gray-400 font-mono text-xs uppercase tracking-widest">
                        {project.category}
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {project.tags?.map((tag) => (
                        <span
                          key={tag}
                          className="bg-gray-950 border border-gray-800 text-gray-400 text-xs px-2.5 py-1 rounded-full"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
              <h3 className="mt-4 text-white font-bold text-lg leading-snug">
                {project.title}
              </h3>
              {project.link ? (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex mt-3 text-indigo-400 hover:text-indigo-300 text-sm font-medium transition-colors"
                >
                  {project.link.replace("https://", "")}
                </a>
              ) : (
                <p className="inline-flex mt-3 text-gray-500 text-sm font-medium">
                  Link available on request
                </p>
              )}
              <p className="mt-4 text-gray-400 text-sm leading-relaxed">
                {project.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Education() {
  return (
    <section id="education" className="bg-gray-900 py-24">
      <div className="max-w-5xl mx-auto px-6">
        <SectionHeading title="Education & Certifications" />
        <div className="mt-12 grid sm:grid-cols-2 gap-6">
          <div className="bg-gray-950 border border-gray-800 rounded-2xl p-6 hover:border-indigo-700 transition-colors">
            <p className="text-indigo-400 font-mono text-xs uppercase tracking-widest mb-2">
              Degree
            </p>
            <h3 className="text-white font-bold text-lg mb-1">
              Bachelor&apos;s Degree in Informatics (S.Kom.)
            </h3>
            <p className="text-gray-400 text-sm">
              Universitas Amikom Purwokerto
            </p>
            <p className="text-gray-600 text-xs mt-1 font-mono">2020 – 2025</p>
          </div>
          <div className="bg-gray-950 border border-gray-800 rounded-2xl p-6 hover:border-indigo-700 transition-colors">
            <p className="text-indigo-400 font-mono text-xs uppercase tracking-widest mb-3">
              Certifications
            </p>
            <ul className="flex flex-col gap-3">
              {CERTS.map((cert) => (
                <li key={cert} className="flex gap-3 text-gray-400 text-sm">
                  <span className="text-indigo-500 shrink-0">✓</span>
                  {cert}
                </li>
              ))}
            </ul>
            <a
              href="https://drive.google.com/drive/folders/16blPnTZ79gWgVCLyKuEAAD9wdvgXEBdu?usp=sharing"
              target="_blank"
              rel="noreferrer"
              className="inline-flex mt-5 bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors"
            >
              View Certificates
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-gray-950 border-t border-gray-800 py-10">
      <div className="max-w-5xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-gray-600">
        <p>
          © 2026{" "}
          <span className="text-gray-400 font-medium">
            Firstyan Ageng Maulana
          </span>
        </p>
        <p>
          Portfolio &amp; live product links available via GitHub and LinkedIn.
        </p>
      </div>
    </footer>
  );
}

function SectionHeading({ title }) {
  return (
    <div className="flex items-center gap-4">
      <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
        {title}
      </h2>
      <div className="flex-1 h-px bg-gray-800" />
    </div>
  );
}

function App() {
  return (
    <div className="min-h-screen bg-gray-950 text-white font-sans">
      <Navbar />
      <main>
        <Hero />
        <Skills />
        <Experience />
        <Portfolio />
        <Education />
      </main>
      <Footer />
    </div>
  );
}

export default App;
