import React from "react";
import {
  ArrowUpRight,
  Code2,
  Database,
  Download,
  ExternalLink,
  Gauge,
  Github,
  Mail,
  MonitorSmartphone,
  Phone,
  ShieldCheck,
  Sparkles
} from "lucide-react";

const resumeHref = "/Shikha_Deep_Resume.pdf";

const projects = [
  {
    title: "Weather App",
    stack: "HTML, CSS, JavaScript, OpenWeatherMap API",
    description:
      "Responsive weather search experience with dynamic city results, real-time API data, and fast interface updates.",
    metric: "95%+ real-time result accuracy",
    icon: MonitorSmartphone
  },
  {
    title: "OTP Validation App",
    stack: "HTML, CSS, JavaScript",
    description:
      "A clean 4-digit OTP interface with instant client-side validation and user-friendly authentication feedback.",
    metric: "98% input-match accuracy",
    icon: ShieldCheck
  },
  {
    title: "Random Password Generator",
    stack: "HTML, CSS, JavaScript",
    description:
      "Strong password generation with selectable length, character options, and a live strength indicator.",
    metric: "99% entropy-focused generation",
    icon: Sparkles
  }
];

const skills = [
  { label: "HTML", group: "Languages" },
  { label: "CSS", group: "Languages" },
  { label: "JavaScript", group: "Languages" },
  { label: "React.js", group: "Framework" },
  { label: "PostgreSQL", group: "Database" },
  { label: "MySQL", group: "Database" },
  { label: "VS Code", group: "Tools" },
  { label: "Version Control", group: "Tools" },
  { label: "Chrome DevTools", group: "Tools" }
];

const achievements = [
  "Recognized for delivering 3+ responsive JavaScript projects with strong UI interaction accuracy.",
  "Awarded for clean, intuitive, mobile-first interfaces using HTML, CSS, and JavaScript.",
  "Improved application load time by 30% through JavaScript and CSS optimization.",
  "Led a team mini-project for a real-time weather dashboard and completed features ahead of schedule."
];

function App() {
  return (
    <main className="min-h-screen bg-linen text-ink">
      <section className="relative overflow-hidden border-b border-ink/10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_10%,rgba(223,238,229,0.9),transparent_28%),linear-gradient(120deg,rgba(247,242,234,1),rgba(223,238,229,0.58)_55%,rgba(179,100,74,0.14))]" />
        <div className="relative mx-auto grid min-h-[92vh] max-w-7xl grid-cols-1 gap-10 px-5 py-6 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:px-10">
          <header className="flex items-center justify-between self-start lg:col-span-2">
            <a className="text-lg font-black tracking-normal" href="#top">
              Shikha Deep
            </a>
            <nav className="hidden items-center gap-6 text-sm font-semibold text-ink/70 sm:flex">
              <a className="hover:text-clay" href="#projects">
                Projects
              </a>
              <a className="hover:text-clay" href="#skills">
                Skills
              </a>
              <a className="hover:text-clay" href="#contact">
                Contact
              </a>
            </nav>
          </header>

          <div id="top" className="flex flex-col justify-center pb-8 lg:pb-14">
            <p className="mb-5 flex w-fit items-center gap-2 rounded-full border border-moss/20 bg-white/50 px-3 py-1.5 text-sm font-bold text-moss">
              <Code2 size={16} aria-hidden="true" />
              Frontend Developer
            </p>
            <h1 className="max-w-3xl text-5xl font-black leading-[1.04] sm:text-6xl lg:text-6xl xl:text-7xl">
              Building clean, responsive web experiences with React and JavaScript.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-ink/72">
              I am a Computer Science graduate from Krishna Engineering College
              focused on frontend development, thoughtful UI implementation, and
              practical web apps that feel fast and easy to use.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                className="inline-flex min-h-12 items-center gap-2 rounded-md bg-clay px-5 py-3 font-bold text-white shadow-soft transition hover:-translate-y-0.5 hover:bg-[#9d513d] focus:outline-none focus:ring-4 focus:ring-clay/25"
                href={resumeHref}
                download="Shikha_Deep_Resume.pdf"
                aria-label="Download Shikha Deep resume as a PDF"
              >
                <Download size={20} aria-hidden="true" />
                Download Resume
              </a>
              <a
                className="inline-flex min-h-12 items-center gap-2 rounded-md border border-ink/15 bg-white/60 px-5 py-3 font-bold text-ink transition hover:-translate-y-0.5 hover:border-moss/40 hover:bg-white"
                href="#projects"
              >
                View Projects
                <ArrowUpRight size={18} aria-hidden="true" />
              </a>
            </div>
            <div className="mt-9 grid max-w-2xl grid-cols-1 gap-3 text-sm font-semibold text-ink/72 sm:grid-cols-2">
              <a className="inline-flex items-center gap-2 hover:text-clay" href="mailto:tiyaa76783@gmail.com">
                <Mail size={17} aria-hidden="true" />
                tiyaa76783@gmail.com
              </a>
              <a className="inline-flex items-center gap-2 hover:text-clay" href="tel:+919211792109">
                <Phone size={17} aria-hidden="true" />
                +91 92117 92109
              </a>
            </div>
          </div>

          <aside className="flex items-center justify-center pb-10 lg:pb-0">
            <div className="w-full max-w-md overflow-hidden rounded-lg border border-ink/12 bg-white shadow-soft">
              <div className="flex items-center justify-between border-b border-ink/10 bg-mint px-5 py-4">
                <div>
                  <p className="text-sm font-bold uppercase tracking-[0.18em] text-moss">
                    Resume Preview
                  </p>
                  <p className="mt-1 font-black">Shikha_Deep_Resume.pdf</p>
                </div>
                <a
                  className="grid size-11 place-items-center rounded-md bg-ink text-white transition hover:bg-clay"
                  href={resumeHref}
                  download="Shikha_Deep_Resume.pdf"
                  aria-label="Download resume PDF"
                  title="Download resume PDF"
                >
                  <Download size={20} aria-hidden="true" />
                </a>
              </div>
              <div className="aspect-[4/5] bg-[#efe8dc] p-5">
                <div className="h-full rounded-md bg-white p-6 shadow-sm">
                  <div className="border-b border-ink/10 pb-4">
                    <p className="text-2xl font-black">Shikha Deep</p>
                    <p className="mt-1 text-sm font-bold text-moss">Frontend Developer</p>
                  </div>
                  <div className="mt-5 space-y-4">
                    <div>
                      <p className="text-xs font-black uppercase tracking-[0.18em] text-clay">Projects</p>
                      <div className="mt-2 space-y-2">
                        <span className="block h-2 w-11/12 rounded-full bg-ink/12" />
                        <span className="block h-2 w-9/12 rounded-full bg-ink/12" />
                        <span className="block h-2 w-10/12 rounded-full bg-ink/12" />
                      </div>
                    </div>
                    <div>
                      <p className="text-xs font-black uppercase tracking-[0.18em] text-clay">Skills</p>
                      <div className="mt-2 flex flex-wrap gap-2">
                        {["HTML", "CSS", "JavaScript", "React.js", "SQL"].map((item) => (
                          <span className="rounded-md bg-mint px-2 py-1 text-xs font-black text-moss" key={item}>
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="rounded-md bg-linen p-4">
                      <p className="text-4xl font-black text-clay">30%</p>
                      <p className="mt-1 text-sm font-bold text-ink/62">frontend performance improvement</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-10" id="projects">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.2em] text-clay">Projects</p>
            <h2 className="mt-2 text-3xl font-black sm:text-4xl">Selected frontend work</h2>
          </div>
          <p className="max-w-xl text-ink/68">
            Practical browser-based applications with attention to validation,
            responsive layouts, and API-powered interactions.
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {projects.map((project) => {
            const Icon = project.icon;
            return (
              <article
                className="rounded-lg border border-ink/10 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-soft"
                key={project.title}
              >
                <div className="mb-5 flex items-start justify-between gap-4">
                  <span className="grid size-12 place-items-center rounded-md bg-mint text-moss">
                    <Icon size={24} aria-hidden="true" />
                  </span>
                  <ExternalLink className="text-ink/35" size={19} aria-hidden="true" />
                </div>
                <h3 className="text-xl font-black">{project.title}</h3>
                <p className="mt-2 text-sm font-bold text-clay">{project.stack}</p>
                <p className="mt-4 leading-7 text-ink/70">{project.description}</p>
                <p className="mt-5 rounded-md bg-linen px-3 py-2 text-sm font-black text-moss">
                  {project.metric}
                </p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="border-y border-ink/10 bg-white" id="skills">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:px-8 lg:grid-cols-[0.75fr_1.25fr] lg:px-10">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.2em] text-clay">Skills</p>
            <h2 className="mt-2 text-3xl font-black sm:text-4xl">Tools I use to build</h2>
            <p className="mt-4 leading-7 text-ink/68">
              A frontend foundation backed by React, database awareness, and
              developer tools for building, debugging, and improving web apps.
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {skills.map((skill) => (
              <div className="rounded-lg border border-ink/10 bg-linen p-4" key={skill.label}>
                <p className="text-xs font-black uppercase tracking-[0.16em] text-moss">
                  {skill.group}
                </p>
                <p className="mt-2 text-lg font-black">{skill.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:px-8 lg:grid-cols-[1fr_1fr] lg:px-10">
        <div>
          <p className="text-sm font-black uppercase tracking-[0.2em] text-clay">Education</p>
          <h2 className="mt-2 text-3xl font-black">B.Tech in Computer Science & Engineering</h2>
          <p className="mt-4 text-lg font-bold text-moss">Krishna Engineering College, Ghaziabad</p>
          <p className="mt-2 text-ink/68">July 2017 - May 2021</p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="rounded-lg bg-mint p-5">
              <Gauge className="text-moss" size={26} aria-hidden="true" />
              <p className="mt-4 text-3xl font-black">30%</p>
              <p className="mt-1 font-semibold text-ink/68">Load-time improvement work</p>
            </div>
            <div className="rounded-lg bg-[#f2ded5] p-5">
              <Database className="text-clay" size={26} aria-hidden="true" />
              <p className="mt-4 text-3xl font-black">SQL</p>
              <p className="mt-1 font-semibold text-ink/68">PostgreSQL and MySQL basics</p>
            </div>
          </div>
        </div>
        <div>
          <p className="text-sm font-black uppercase tracking-[0.2em] text-clay">Achievements</p>
          <h2 className="mt-2 text-3xl font-black">Highlights from my resume</h2>
          <div className="mt-6 space-y-3">
            {achievements.map((achievement) => (
              <div className="flex gap-3 rounded-lg border border-ink/10 bg-white p-4" key={achievement}>
                <span className="mt-1 size-2 shrink-0 rounded-full bg-clay" />
                <p className="leading-7 text-ink/72">{achievement}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="bg-ink px-5 py-12 text-white sm:px-8 lg:px-10" id="contact">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.2em] text-mint">Contact</p>
            <h2 className="mt-2 text-3xl font-black">Let&apos;s build something useful.</h2>
            <p className="mt-3 max-w-xl text-white/68">
              Available for frontend opportunities, React projects, and practical UI implementation work.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              className="inline-flex min-h-12 items-center gap-2 rounded-md bg-white px-5 py-3 font-bold text-ink transition hover:bg-mint"
              href="mailto:tiyaa76783@gmail.com"
            >
              <Mail size={19} aria-hidden="true" />
              Email Me
            </a>
            <a
              className="inline-flex min-h-12 items-center gap-2 rounded-md border border-white/20 px-5 py-3 font-bold text-white transition hover:bg-white/10"
              href={resumeHref}
              download="Shikha_Deep_Resume.pdf"
            >
              <Download size={19} aria-hidden="true" />
              Resume PDF
            </a>
            <a
              className="grid size-12 place-items-center rounded-md border border-white/20 text-white transition hover:bg-white/10"
              href="https://github.com/"
              aria-label="GitHub profile"
              title="GitHub profile"
            >
              <Github size={20} aria-hidden="true" />
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}

export default App;
