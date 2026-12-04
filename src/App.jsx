import { useEffect, useRef, useState } from "react";
import { profile, education, experience, projects, skills, learning, certifications } from "./data.js";

// Screenshots are picked up automatically from src/assets/screenshots/
// Name them: <project-slug>-1.png, <project-slug>-2-revenue-overview.png, ...
const shotFiles = import.meta.glob("./assets/screenshots/*.{png,jpg,jpeg,webp,gif}", { eager: true, query: "?url", import: "default" });

function shotsOf(p) {
  const auto = Object.entries(shotFiles)
    .filter(([path]) => path.split("/").pop().startsWith(p.slug + "-"))
    .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
    .map(([path, src]) => {
      const rest = path.split("/").pop().replace(/\.[^.]+$/, "").slice(p.slug.length + 1);
      const text = rest.replace(/^\d+-?/, "").replace(/[-_]+/g, " ").trim();
      return { src, caption: text ? text[0].toUpperCase() + text.slice(1) : p.title };
    });
  return [...auto, ...p.screenshots];
}

const ICONS = {
  db: <><ellipse cx="12" cy="5" rx="8" ry="3" /><path d="M4 5v6c0 1.7 3.6 3 8 3s8-1.3 8-3V5" /><path d="M4 11v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6" /></>,
  chart: <><path d="M4 20V10" /><path d="M10 20V4" /><path d="M16 20v-7" /><path d="M22 20H2" /></>,
  code: <><path d="m8 8-4 4 4 4" /><path d="m16 8 4 4-4 4" /><path d="m14 5-4 14" /></>,
  server: <><rect x="3" y="4" width="18" height="6" rx="2" /><rect x="3" y="14" width="18" height="6" rx="2" /><path d="M7 7h.01M7 17h.01" /></>,
  layout: <><rect x="3" y="3" width="18" height="18" rx="2" /><path d="M3 9h18" /><path d="M9 21V9" /></>,
  flask: <><path d="M10 2v7.5L4.5 19a2 2 0 0 0 1.8 3h11.4a2 2 0 0 0 1.8-3L14 9.5V2" /><path d="M8.5 2h7" /></>,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></>,
  github: <path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21" />,
  linkedin: <><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" /><rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" /></>,
  terminal: <><path d="m4 17 6-6-6-6" /><path d="M12 19h8" /></>,
  award: <><circle cx="12" cy="8" r="6" /><path d="M15.5 13.5 17 22l-5-3-5 3 1.5-8.5" /></>,
  arrow: <><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></>,
};
const TAG_ICON = { Data: "chart", "Web App": "layout", Research: "flask" };
const STATUS = { completed: "Completed", progress: "In progress" };

function Icon({ name, size = 18 }) {
  return <svg className="ico" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{ICONS[name]}</svg>;
}

const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || seen) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } }, { threshold });
    io.observe(el);
    return () => io.disconnect();
  }, [seen, threshold]);
  return [ref, seen];
}

function Reveal({ as: Tag = "div", delay = 0, className = "", children, ...rest }) {
  const [ref, seen] = useInView();
  return <Tag ref={ref} className={"reveal " + (seen ? "in " : "") + className} style={{ "--d": delay + "ms" }} {...rest}>{children}</Tag>;
}

function Stat({ n, suffix = "", label }) {
  const [ref, seen] = useInView(0.5);
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!seen) return;
    if (reduced()) { setV(n); return; }
    let raf, t0;
    const tick = (t) => {
      if (t0 === undefined) t0 = t;
      const k = Math.min((t - t0) / 1200, 1);
      setV(Math.round(n * (1 - Math.pow(1 - k, 3))));
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [seen, n]);
  return <div ref={ref}><dt>{v}{suffix}</dt><dd>{label}</dd></div>;
}

function useRoute() {
  const get = () => window.location.hash.replace(/^#\/?/, "");
  const [route, setRoute] = useState(get());
  useEffect(() => {
    const on = () => { setRoute(get()); window.scrollTo(0, 0); };
    window.addEventListener("hashchange", on);
    return () => window.removeEventListener("hashchange", on);
  }, []);
  return route;
}

function go(id) {
  const scroll = () => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  if (window.location.hash.startsWith("#/project")) { window.location.hash = "#/"; setTimeout(scroll, 80); }
  else scroll();
}

function Nav() {
  const items = [["experience", "Experience"], ["projects", "Projects"], ["skills", "Skills"], ["certifications", "Certifications"], ["contact", "Contact"]];
  return (
    <header className="nav">
      <div className="nav-in">
        <a className="brand" href="#/" onClick={() => window.scrollTo(0, 0)}>{profile.name}</a>
        <nav aria-label="Sections">{items.map(([id, label]) => <button key={id} onClick={() => go(id)}>{label}</button>)}</nav>
      </div>
    </header>
  );
}

function Head({ eyebrow, title }) {
  return <Reveal className="head"><p className="eyebrow">{eyebrow}</p><h2>{title}</h2></Reveal>;
}

function Badge({ project }) {
  return (
    <span className="badges">
      <span className={"badge tag-" + project.tag.replace(" ", "").toLowerCase()}><Icon name={TAG_ICON[project.tag]} size={13} />{project.tag === "Data" ? "Data project" : project.tag === "Web App" ? "Web app" : project.tag}</span>
      {project.status && <span className={"badge st-" + project.status}>{STATUS[project.status]}</span>}
    </span>
  );
}

function Thumb({ project }) {
  const shot = shotsOf(project)[0];
  return shot
    ? <div className="thumb"><img src={shot.src} alt={shot.caption} loading="lazy" /></div>
    : <div className="thumb empty"><Icon name={TAG_ICON[project.tag]} size={34} /><span>Preview coming soon</span></div>;
}

function Home() {
  const [filter, setFilter] = useState("All");
  const tags = ["All", ...new Set(projects.map((p) => p.tag))];
  const shown = projects.filter((p) => filter === "All" || p.tag === filter);
  const built = projects.filter((p) => p.tag !== "Research").length;
  return (
    <>
      <section className="hero">
        <div className="blob b1" aria-hidden="true" /><div className="blob b2" aria-hidden="true" />
        <div className="hero-text">
          <p className="eyebrow">{profile.location}</p>
          <h1 className="name">{profile.name}</h1>
          <p className="headline">{profile.headline}</p>
          <p className="intro">{profile.intro}</p>
          <div className="cta">
            <button className="btn primary" onClick={() => go("projects")}>View projects <Icon name="arrow" size={16} /></button>
            <a className="btn" href={"mailto:" + profile.email}><Icon name="mail" size={16} />Get in touch</a>
          </div>
        </div>
        <div className="photo-wrap"><img className="photo" src={profile.photo} alt={"Portrait of " + profile.name} /></div>
      </section>

      <Reveal as="dl" className="stats">
        <Stat n={5} suffix=" months" label="Data analyst internship" />
        <Stat n={built} label="Projects built" />
        <Stat n={profile.leetcodeCount} label="LeetCode SQL problems" />
        <Stat n={certifications.length} label="Certifications" />
      </Reveal>

      <section id="experience">
        <Head eyebrow="Experience" title="Where I’ve worked" />
        {experience.map((e) => (
          <Reveal as="article" className="panel" key={e.org}>
            <div className="row"><h3>{e.role}</h3><span className="meta">{e.period}</span></div>
            <p className="org">{e.org}</p>
            <ul>{e.points.map((x) => <li key={x}>{x}</li>)}</ul>
            <p className="meta">{e.note}</p>
          </Reveal>
        ))}
        <Reveal as="article" className="panel" delay={80}>
          <div className="row"><h3>{education.degree}</h3><span className="meta">{education.period}</span></div>
          <p className="org">{education.school}</p>
        </Reveal>
      </section>

      <section id="projects">
        <Head eyebrow="Selected work" title="Projects" />
        <div className="filters" role="group" aria-label="Filter projects">
          {tags.map((f) => <button key={f} className={f === filter ? "on" : ""} aria-pressed={f === filter} onClick={() => setFilter(f)}>{f}</button>)}
        </div>
        <div className="grid">
          {shown.map((p, i) => (
            <Reveal as="a" className="card" key={p.slug} href={"#/project/" + p.slug} delay={(i % 2) * 100}>
              <Thumb project={p} />
              <div className="card-body">
                <Badge project={p} />
                <h3>{p.title}</h3>
                <p>{p.summary}</p>
                <p className="stack">{p.stack.slice(0, 4).join(" · ")}</p>
                <span className="more">View details <Icon name="arrow" size={15} /></span>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="skills">
        <Head eyebrow="Toolkit" title="Skills" />
        <div className="skills">
          {skills.map((s, i) => (
            <Reveal className="panel skill" key={s.group} delay={i * 90}>
              <span className="icon-box"><Icon name={s.icon} size={22} /></span>
              <h3>{s.group}</h3>
              <p className="chips">{s.items.map((x) => <span key={x}>{x}</span>)}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="certifications">
        <Head eyebrow="Learning" title="Certifications" />
        <ul className="certs">
          {certifications.map((c, i) => (
            <Reveal as="li" key={c.name} delay={i * 70}>
              <span className="icon-box sm"><Icon name="award" size={18} /></span>
              <div className="grow">
                <h3>{c.name}</h3>
                <p className="meta">{c.issuer} · {c.issued}{c.skills.length > 0 && " · " + c.skills.join(", ")}</p>
              </div>
              <a href={c.href} target="_blank" rel="noreferrer">Credential ↗</a>
            </Reveal>
          ))}
        </ul>
        <p className="meta">Also completed: {learning.join("; ")}.</p>
      </section>

      <section id="contact" className="contact">
        <Head eyebrow="Contact" title="Let’s talk" />
        <Reveal><p className="intro">I’m looking for data analyst, data engineering and analytics engineering opportunities. The best way to reach me is by email.</p></Reveal>
        <Reveal className="cta" delay={80}>
          <a className="btn primary" href={"mailto:" + profile.email}><Icon name="mail" size={16} />{profile.email}</a>
          <a className="btn" href={profile.linkedin} target="_blank" rel="noreferrer"><Icon name="linkedin" size={16} />LinkedIn</a>
          <a className="btn" href={profile.github} target="_blank" rel="noreferrer"><Icon name="github" size={16} />GitHub</a>
          <a className="btn" href={profile.leetcode} target="_blank" rel="noreferrer"><Icon name="terminal" size={16} />LeetCode SQL</a>
        </Reveal>
      </section>
    </>
  );
}

function Project({ slug }) {
  const p = projects.find((x) => x.slug === slug);
  if (!p) return <p>Project not found. <a href="#/">Back to portfolio</a></p>;
  const shots = shotsOf(p);
  return (
    <article className="detail enter">
      <a className="back" href="#/">← Back to portfolio</a>
      <Badge project={p} />
      <h1>{p.title}</h1>
      <p className="headline">{p.description}</p>
      {p.links.length > 0 && <div className="cta">{p.links.map((l) => <a key={l.href} className="btn primary" href={l.href} target="_blank" rel="noreferrer"><Icon name="github" size={16} />{l.label}</a>)}</div>}

      <h2>What I did</h2>
      <ul className="points">{p.highlights.map((h) => <li key={h}>{h}</li>)}</ul>
      {p.honest && <p className="note"><strong>Limitations.</strong> {p.honest}</p>}
      {p.stack.length > 0 && (<><h2>Tech stack</h2><p className="chips">{p.stack.map((s) => <span key={s}>{s}</span>)}</p></>)}

      <h2>Screenshots</h2>
      {shots.length === 0 ? (
        <div className="thumb empty big"><Icon name={TAG_ICON[p.tag]} size={38} /><span>Screenshots coming soon</span></div>
      ) : (
        <div className="shots">
          {shots.map((s, i) => <Reveal as="figure" key={s.src} delay={i * 60}><img src={s.src} alt={s.caption} loading="lazy" /><figcaption>{s.caption}</figcaption></Reveal>)}
        </div>
      )}
    </article>
  );
}

export default function App() {
  const route = useRoute();
  const m = route.match(/^project\/(.+)$/);
  return (
    <>
      <Nav />
      <main className="wrap">{m ? <Project slug={m[1]} /> : <Home />}</main>
      <footer className="foot">© {new Date().getFullYear()} {profile.name}</footer>
    </>
  );
}
