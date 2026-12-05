import { useEffect, useRef, useState } from "react";
import { profile, education, experience, projects, skills, learning, certifications, practice } from "./data.js";
import Gallery from "./Gallery.jsx";

/* ---------- icons ---------- */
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
  trophy: <><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" /><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" /><path d="M4 22h16" /><path d="M10 14.66V17c0 .55-.47.98-1.21 1.21C7.85 18.75 7 20.24 7 22" /><path d="M14 14.66V17c0 .55.47.98 1.21 1.21C16.15 18.75 17 20.24 17 22" /><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" /></>,
  pin: <><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0z" /><circle cx="12" cy="10" r="3" /></>,
  download: <><path d="M12 3v12" /><path d="m7 10 5 5 5-5" /><path d="M5 21h14" /></>,
  arrow: <><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></>,
  layers: <><path d="m12 3 9 5-9 5-9-5z" /><path d="m3 13 9 5 9-5" /></>,
  phone: <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" />,
  briefcase: <><rect x="3" y="7" width="18" height="13" rx="2" /><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" /></>,
};
const TAG_ICON = { Data: "chart", "Web App": "layout", Research: "flask" };
const TAG_LABEL = { Data: "Data project", "Web App": "Web app", Research: "Research" };
const STATUS = { completed: "Completed", progress: "In progress" };

function Icon({ name, size = 18 }) {
  return <svg className="ico" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{ICONS[name]}</svg>;
}

function WhatsAppGlyph({ size = 30 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path d="M16 3.2A12.7 12.7 0 0 0 5 22.3L3.4 28.6l6.5-1.7A12.7 12.7 0 1 0 16 3.2z" fill="#fff" />
      <path d="M16 5.3a10.6 10.6 0 0 0-9 16.1l.3.5-1 3.8 3.9-1 .5.3A10.6 10.6 0 1 0 16 5.3z" fill="#25D366" />
      <path transform="translate(9.6 9.4) scale(.55)" d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" fill="#fff" />
    </svg>
  );
}

/* ---------- motion helpers ---------- */
const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || seen) return;
    // rootMargin: start revealing a little before the element reaches the screen
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } }, { threshold, rootMargin: "0px 0px 300px 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, [seen, threshold]);
  return [ref, seen];
}

function Reveal({ as: Tag = "div", delay = 0, className = "", children, ...rest }) {
  const [ref, seen] = useInView(0);
  return <Tag ref={ref} className={"reveal " + (seen ? "in " : "") + className} {...rest}>{children}</Tag>;
}

function Stat({ n, suffix = "", label }) {
  const [ref, seen] = useInView(0.3);
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!seen) return;
    if (reduced()) { setV(n); return; }
    let raf, t0;
    const tick = (t) => {
      if (t0 === undefined) t0 = t;
      const k = Math.min((t - t0) / 450, 1);
      setV(Math.round(n * (1 - Math.pow(1 - k, 3))));
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [seen, n]);
  return <div ref={ref}><dt>{v.toLocaleString("en-US")}{suffix}</dt><dd>{label}</dd></div>;
}

function Typer({ words }) {
  const [i, setI] = useState(0);
  const [t, setT] = useState(words[0]);
  const [del, setDel] = useState(false);
  useEffect(() => {
    if (reduced()) { setT(words[0]); return; }
    const w = words[i % words.length];
    const id = setTimeout(() => {
      if (!del && t === w) return setDel(true);
      if (del && t === "") { setDel(false); return setI(i + 1); }
      setT(del ? w.slice(0, t.length - 1) : w.slice(0, t.length + 1));
    }, !del && t === w ? 1500 : del ? 15 : 30);
    return () => clearTimeout(id);
  }, [t, del, i, words]);
  return <span className="typer">{t}<i aria-hidden="true" /></span>;
}

/* Page-wide effects: scroll progress bar + cursor glow on glass cards (no re-renders) */
function PageFx() {
  const bar = useRef(null);
  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const h = document.documentElement.scrollHeight - window.innerHeight;
        if (bar.current) bar.current.style.transform = `scaleX(${h > 0 ? Math.min(window.scrollY / h, 1) : 0})`;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => { window.removeEventListener("scroll", onScroll); cancelAnimationFrame(raf); };
  }, []);
  return (
    <>
      <div className="bg" aria-hidden="true"><i className="o o1" /><i className="o o2" /><i className="o o3" /><i className="o o4" /></div>
      <div className="progress" aria-hidden="true"><span ref={bar} /></div>
    </>
  );
}

/* ---------- routing ---------- */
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
  const scroll = () => document.getElementById(id)?.scrollIntoView({ behavior: "auto" });
  if (window.location.hash.startsWith("#/project")) { window.location.hash = "#/"; setTimeout(scroll, 0); }
  else scroll();
}

/* ---------- project artwork (SVG, used on cards and project pages) ---------- */
function Art({ slug }) {
  const id = "g-" + slug;
  const f = `url(#${id})`;
  const defs = <defs><linearGradient id={id} x1="0" y1="0" x2="1" y2="1"><stop offset="0" style={{ stopColor: "var(--g1)" }} /><stop offset="1" style={{ stopColor: "var(--g2)" }} /></linearGradient></defs>;
  const grid = <g className="a-grid">{[30, 60, 90, 120, 150].map((y) => <line key={y} x1="0" x2="320" y1={y} y2={y} />)}{[64, 128, 192, 256].map((x) => <line key={x} y1="0" y2="180" x1={x} x2={x} />)}</g>;
  let body;
  if (slug === "contoso-retail-analytics") {
    const hs = [50, 80, 62, 105, 92, 132];
    body = <>
      {hs.map((h, i) => <rect key={i} className="a-bar" style={{ animationDelay: i * 90 + "ms" }} x={36 + i * 42} y={160 - h} width="26" height={h} rx="6" fill={f} />)}
      <polyline className="a-line" points={hs.map((h, i) => `${49 + i * 42},${150 - h - 8}`).join(" ")} />
      {hs.map((h, i) => <circle key={i} className="a-dot" cx={49 + i * 42} cy={150 - h - 8} r="4.5" />)}
    </>;
  } else if (slug === "fintech-lanka-analytics") {
    body = <>
      <circle cx="105" cy="90" r="48" className="a-ring" />
      <circle cx="105" cy="90" r="48" className="a-arc" style={{ stroke: f }} transform="rotate(-90 105 90)" strokeDasharray="179 302" />
      <text x="105" y="97" textAnchor="middle" className="a-txt">59%</text>
      {[150, 112, 84, 58].map((w, i) => <rect key={i} className="a-hbar" style={{ animationDelay: i * 110 + "ms", width: w }} x="185" y={52 + i * 28} height="14" rx="7" fill={f} />)}
    </>;
  } else if (slug === "framingham-heart-disease") {
    body = <>
      <path className="a-heart" d="M160 152C62 94 84 28 160 70c76-42 98 24 0 82z" fill={f} />
      <polyline className="a-ecg" points="14,98 96,98 112,98 128,56 144,136 160,84 172,98 306,98" />
    </>;
  } else if (slug === "malicious-url-detector") {
    body = <>
      <rect x="40" y="22" width="240" height="22" rx="11" className="a-ring" style={{ fill: "none" }} />
      <text x="56" y="38" className="a-mono">http://paypa1-login.xyz</text>
      <path className="a-shield" d="M160 56l56 20v40c0 28-24 44-56 56-32-12-56-28-56-56V76z" fill={f} />
      <path d="M137 114l17 17 30-34" className="a-check" />
    </>;
  } else if (slug === "data-jobs-sql-analysis") {
    body = <>
      <rect x="30" y="20" width="260" height="140" rx="14" className="a-ring" style={{ fill: "none" }} />
      <line x1="30" x2="290" y1="46" y2="46" className="a-ring" />
      <text x="46" y="39" className="a-mono">SELECT job_title, AVG(salary)</text>
      {[200, 164, 136, 104, 76].map((w, i) => <rect key={i} className="a-hbar" style={{ animationDelay: i * 100 + "ms", width: w }} x="46" y={60 + i * 20} height="12" rx="6" fill={f} />)}
    </>;
  } else {
    const pts = [[160, 40], [70, 80], [250, 80], [95, 140], [225, 140]];
    body = <>
      {pts.map(([x, y], i) => <line key={i} x1="160" y1="90" x2={x} y2={y} className="a-link" />)}
      <circle cx="160" cy="90" r="26" fill={f} className="a-pulse" />
      {pts.map(([x, y], i) => <circle key={i} cx={x} cy={y} r="15" fill={f} opacity=".85" />)}
    </>;
  }
  return <svg className="art" viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Project illustration">{defs}{grid}{body}</svg>;
}

function Badge({ project }) {
  return (
    <span className="badges">
      <span className={"badge tag-" + project.tag.replace(" ", "").toLowerCase()}><Icon name={TAG_ICON[project.tag]} size={13} />{TAG_LABEL[project.tag]}</span>
      {project.status && <span className={"badge st-" + project.status}>{STATUS[project.status]}</span>}
    </span>
  );
}

/* ---------- layout pieces ---------- */
const NAV_ITEMS = [["experience", "Experience"], ["projects", "Projects"], ["skills", "Skills"], ["achievement", "Achievement"], ["certifications", "Certifications"], ["contact", "Contact"]];
const NAV_BREAKPOINT = 1100; // keep in sync with the @media (max-width:1100px) rule in styles.css

/*
  Navigation. On small screens the SAME glass pill grows downward into the menu
  (the bar never shrinks or changes width), and closes the same way.
*/
function Nav() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    const onResize = () => window.innerWidth > NAV_BREAKPOINT && setOpen(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => { window.removeEventListener("keydown", onKey); window.removeEventListener("resize", onResize); };
  }, []);

  const pick = (id) => {
    const wasOpen = open;
    setOpen(false);
    setTimeout(() => go(id), 0); // let the menu fold away first, then scroll
  };

  return (
    <header className={"nav" + (open ? " is-open" : "")}>
      <div className="scrim" onClick={() => setOpen(false)} aria-hidden="true" />
      <div className="nav-in">
        <div className="nav-bar">
          <a className="brand" href="#/" onClick={() => { setOpen(false); window.scrollTo(0, 0); }}>{profile.name}</a>
          <nav className="nav-links" aria-label="Sections">{NAV_ITEMS.map(([id, label]) => <button key={id} onClick={() => pick(id)}>{label}</button>)}</nav>
          <div className="nav-right">
            <button className="nav-cta" onClick={() => pick("contact")}><span className="live" />Hire me</button>
            <button className="burger" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen((o) => !o)}>
              <span /><span /><span />
            </button>
          </div>
        </div>
        <div id="mobile-menu" className="mnav-wrap">
          <div className="mnav">
            {NAV_ITEMS.map(([id, label], i) => (
              <button key={id} style={{ "--i": i }} tabIndex={open ? 0 : -1} onClick={() => pick(id)}>{label}<Icon name="arrow" size={16} /></button>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}

function Head({ eyebrow, title, lead }) {
  return <Reveal className="head"><p className="eyebrow">{eyebrow}</p><h2>{title}</h2>{lead && <p className="lead">{lead}</p>}</Reveal>;
}

function WhatsAppFloat() {
  const href = `https://wa.me/${profile.whatsapp}?text=${encodeURIComponent("Hi Nismi, I saw your portfolio and would like to talk.")}`;
  return (
    <a className="wa" href={href} target="_blank" rel="noreferrer" aria-label={"Chat on WhatsApp " + profile.whatsappDisplay}>
      <span className="wa-label">Chat on WhatsApp<small>{profile.whatsappDisplay}</small></span>
      <span className="wa-btn"><span className="wa-ping" /><WhatsAppGlyph /></span>
    </a>
  );
}

/* ---------- home ---------- */
function Home() {
  const [filter, setFilter] = useState("All");
  const tags = ["All", ...new Set(projects.map((p) => p.tag))];
  const shown = projects.filter((p) => filter === "All" || p.tag === filter);
  const built = projects.filter((p) => p.tag !== "Research").length;
  const flat = skills.flatMap((s) => s.items.map((x) => ({ x, g: s.group })));
  const half = Math.ceil(flat.length / 2);
  const rows = [flat.slice(0, half), flat.slice(half)];
  const marquee = (list, rev) => (
    <div className={"marquee" + (rev ? " rev" : "")} aria-hidden="true">
      <div className="track">{[...list, ...list].map((s, i) => <span key={i} className={"mchip g" + (skills.findIndex((k) => k.group === s.g))}><i />{s.x}</span>)}</div>
    </div>
  );
  return (
    <>
      <section className="hero">
        <svg className="hero-spark" viewBox="0 0 1200 200" preserveAspectRatio="none" aria-hidden="true"><polyline points="0,150 100,130 200,140 300,90 400,110 500,60 600,80 700,40 800,70 900,30 1000,50 1200,10" /></svg>
        <div className="hero-text">
          <p className="hire-badge"><span className="live" />Open to data roles · Immediate start</p>
          <h1 className="name">{profile.name}</h1>
          <p className="role"><Typer words={profile.roles} /></p>
          <p className="headline">{profile.headline}</p>
          <p className="intro">{profile.intro}</p>
          <p className="loc"><Icon name="pin" size={16} />{profile.location}</p>
          <div className="cta">
            <button className="btn primary" onClick={() => go("projects")}>View projects <Icon name="arrow" size={16} /></button>
            <a className="btn" href={profile.resume} download><Icon name="download" size={16} />Resume</a>
            <a className="btn wa-btn-inline" href={`https://wa.me/${profile.whatsapp}`} target="_blank" rel="noreferrer"><Icon name="phone" size={16} />WhatsApp</a>
            <a className="btn" href={"mailto:" + profile.email}><Icon name="mail" size={16} />Email</a>
          </div>
        </div>
        <div className="stage">
          <div className="photo-wrap"><img className="photo" fetchpriority="high" decoding="async" src={profile.photo} alt={"Portrait of " + profile.name} /></div>
          <span className="fchip c1"><Icon name="db" size={16} />PostgreSQL</span>
          <span className="fchip c2"><Icon name="chart" size={16} />Power BI</span>
          <span className="fchip c3"><Icon name="code" size={16} />Python</span>
          <span className="fchip c4"><Icon name="layers" size={16} />Star schema</span>
        </div>
      </section>

      <Reveal as="dl" className="stats">
        <Stat n={6} suffix=" months" label="Data analyst internship" />
        <Stat n={built} label="Data & web projects built" />
        <Stat n={100000} suffix="+" label="Rows modelled in a star schema" />
        <Stat n={certifications.length} label="Certifications" />
      </Reveal>

      <section id="experience">
        <Head eyebrow="Experience" title="Where I’ve worked" />
        <div className="two">
          {experience.map((e) => (
            <Reveal as="article" className="panel" key={e.org}>
              <span className="icon-box"><Icon name="briefcase" size={22} /></span>
              <div className="row"><h3>{e.role}</h3><span className="meta">{e.period}</span></div>
              <p className="org">{e.org}</p>
              <ul>{e.points.map((x) => <li key={x}>{x}</li>)}</ul>
              <p className="meta">{e.note}</p>
            </Reveal>
          ))}
          <Reveal as="article" className="panel">
            <span className="icon-box"><Icon name="award" size={22} /></span>
            <div className="row"><h3>{education.degree}</h3><span className="meta">{education.period}</span></div>
            <p className="org">{education.school}</p>
          </Reveal>
        </div>
      </section>

      <section id="projects">
        <Head eyebrow="Selected work" title="Projects" lead="Open any project to see the dashboards, screenshots and demos." />
        <div className="filters" role="group" aria-label="Filter projects">
          {tags.map((f) => <button key={f} className={f === filter ? "on" : ""} aria-pressed={f === filter} onClick={() => setFilter(f)}>{f}</button>)}
        </div>
        <div className="grid">
          {shown.map((p) => (
            <Reveal as="a" className="card" key={p.slug} href={"#/project/" + p.slug}>
              <div className="thumb"><Art slug={p.slug} /><span className="metric"><b>{p.metric.value}</b>{p.metric.label}</span></div>
              <div className="card-body">
                <Badge project={p} />
                <h3>{p.title}</h3>
                <p>{p.summary}</p>
                <p className="stack">{p.stack.slice(0, 4).join(" · ")}</p>
                <span className="more">View project <Icon name="arrow" size={15} /></span>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="skills">
        <Head eyebrow="Toolkit" title="Skills" lead="The tools I use to collect, model, analyse and present data." />
        {marquee(rows[0], false)}
        {marquee(rows[1], true)}
        <div className="skills">
          {skills.map((s) => (
            <Reveal className="panel skill" key={s.group}>
              <span className="icon-box"><Icon name={s.icon} size={22} /></span>
              <h3>{s.group}</h3>
              <p className="chips">{s.items.map((x) => <span key={x}>{x}</span>)}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="achievement">
        <Head eyebrow="Achievement" title="LeetCode SQL" lead="Projects show what I build. This shows the habit behind it: regular, deliberate SQL practice." />
        <div className="ach">
          <Reveal className="ach-badge">
            <div className="ring">
              <svg viewBox="0 0 160 160" aria-hidden="true">
                <defs><linearGradient id="achg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" style={{ stopColor: "var(--g1)" }} /><stop offset="1" style={{ stopColor: "var(--g3)" }} /></linearGradient></defs>
                <circle className="ring-bg" cx="80" cy="80" r="70" />
                <circle className="ring-arc" cx="80" cy="80" r="70" transform="rotate(-90 80 80)" />
              </svg>
              <span className="ring-ico"><Icon name="trophy" size={44} /></span>
            </div>
            <div className="ach-text">
              <span className="medal"><Icon name="award" size={14} />Achievement unlocked</span>
              <dl className="big"><Stat n={practice.solved} suffix="+" label={"LeetCode SQL problems solved in " + practice.dialect} /></dl>
              <p className="chips">{practice.topics.map((t) => <span key={t}>{t}</span>)}</p>
              <div className="cta">
                <a className="btn primary" href={profile.leetcode} target="_blank" rel="noreferrer"><Icon name="terminal" size={16} />View solutions on GitHub</a>
                {profile.leetcodeProfile && <a className="btn" href={profile.leetcodeProfile} target="_blank" rel="noreferrer">LeetCode profile</a>}
              </div>
            </div>
          </Reveal>
          <Reveal className="code-card">
            <div className="code-bar"><i /><i /><i /><span>practice.sql · {practice.dialect}</span></div>
            <pre><code><span className="k">SELECT</span> department, name, salary{"\n"}<span className="k">FROM</span> ({"\n"}  <span className="k">SELECT</span> *,{"\n"}    <span className="f">DENSE_RANK</span>() <span className="k">OVER</span> ({"\n"}      <span className="k">PARTITION BY</span> department{"\n"}      <span className="k">ORDER BY</span> salary <span className="k">DESC</span>{"\n"}    ) <span className="k">AS</span> rnk{"\n"}  <span className="k">FROM</span> employee{"\n"}) t{"\n"}<span className="k">WHERE</span> rnk &lt;= <span className="n">3</span>;</code></pre>
            <p className="code-note">An example of the kind of query I practise.</p>
          </Reveal>
        </div>
      </section>

      <section id="certifications">
        <Head eyebrow="Learning" title="Certifications" />
        <ul className="certs">
          {certifications.map((c) => (
            <Reveal as="li" key={c.name}>
              <span className="icon-box sm"><Icon name="award" size={18} /></span>
              <div className="grow">
                <h3>{c.name}</h3>
                <p className="meta">{c.issuer} · {c.issued}{c.skills.length > 0 && " · " + c.skills.join(", ")}</p>
              </div>
              {c.href && <a href={c.href} target="_blank" rel="noreferrer">Credential ↗</a>}
            </Reveal>
          ))}
        </ul>
      </section>

      <section id="contact" className="contact">
        <Reveal className="contact-card">
          <p className="eyebrow">Contact</p>
          <h2>Looking for a data analyst? Let’s talk.</h2>
          <p className="lead">I’m looking for data analyst, data engineering and analytics engineering roles. WhatsApp or email is the fastest way to reach me.</p>
          <p className="loc"><Icon name="pin" size={16} />Based in {profile.location}</p>
          <div className="cta">
            <a className="btn primary" href={`https://wa.me/${profile.whatsapp}`} target="_blank" rel="noreferrer"><Icon name="phone" size={16} />WhatsApp {profile.whatsappDisplay}</a>
            <a className="btn" href={"mailto:" + profile.email}><Icon name="mail" size={16} />{profile.email}</a>
            <a className="btn" href={profile.linkedin} target="_blank" rel="noreferrer"><Icon name="linkedin" size={16} />LinkedIn</a>
            <a className="btn" href={profile.github} target="_blank" rel="noreferrer"><Icon name="github" size={16} />GitHub</a>
            <a className="btn" href={profile.resume} download><Icon name="download" size={16} />Resume</a>
          </div>
        </Reveal>
      </section>
    </>
  );
}

/* ---------- project page ---------- */
function Project({ slug }) {
  const idx = projects.findIndex((x) => x.slug === slug);
  const p = projects[idx];
  if (!p) return <section><p>Project not found. <a href="#/">Back to portfolio</a></p></section>;
  const next = projects[(idx + 1) % projects.length];
  return (
    <article className="detail enter">
      <div className="d-hero">
        <div>
          <a className="back" href="#/">← Back to portfolio</a>
          <Badge project={p} />
          <h1>{p.title}</h1>
          <p className="headline">{p.description}</p>
          <div className="cta">
            {p.links.map((l) => <a key={l.href} className="btn primary" href={l.href} target="_blank" rel="noreferrer"><Icon name="github" size={16} />{l.label}</a>)}
            <a className="btn" href={`https://wa.me/${profile.whatsapp}`} target="_blank" rel="noreferrer"><Icon name="phone" size={16} />Discuss this project</a>
          </div>
        </div>
        <div className="d-art"><Art slug={p.slug} /><span className="metric"><b>{p.metric.value}</b>{p.metric.label}</span></div>
      </div>

      <Gallery project={p} />

      <div className="d-cols">
        <div>
          <h2 className="d-h">What I did</h2>
          <ul className="points">{p.highlights.map((h) => <li key={h}>{h}</li>)}</ul>
        </div>
        <div>
          {p.stack.length > 0 && (<><h2 className="d-h">Tech stack</h2><p className="chips">{p.stack.map((s) => <span key={s}>{s}</span>)}</p></>)}
          <a className="next" href={"#/project/" + next.slug}><span>Next project</span><b>{next.title}</b><Icon name="arrow" size={18} /></a>
        </div>
      </div>
    </article>
  );
}

export default function App() {
  const route = useRoute();
  const m = route.match(/^project\/(.+)$/);
  return (
    <>
      <PageFx />
      <Nav />
      <main>{m ? <Project key={m[1]} slug={m[1]} /> : <Home />}</main>
      <footer className="foot">© {new Date().getFullYear()} {profile.name} · {profile.location}</footer>
      <WhatsAppFloat />
    </>
  );
}