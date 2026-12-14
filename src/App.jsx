import { useEffect, useState } from "react";
import { profile, education, skills, projects, gallery } from "./data.js";

const nav = [
  ["home", "Home"],
  ["about", "About"],
  ["skills", "Skills"],
  ["projects", "Projects"],
  ["gallery", "Gallery"],
  ["contact", "Contact"],
];

const Icon = ({ d }) => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={d} />
  </svg>
);
const icons = {
  github: "M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21",
  arrow: "M7 17 17 7M8 7h9v9",
  mail: "M4 6h16v12H4zM4 7l8 6 8-6",
  phone: "M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2",
  close: "M6 6l12 12M18 6 6 18",
};

const Folder = () => (
  <svg viewBox="0 0 32 28" width="38" height="33" aria-hidden="true">
    <path d="M2 5a3 3 0 0 1 3-3h7l3 3h12a3 3 0 0 1 3 3v3H2z" fill="#2b6b4f" />
    <path d="M2 10a2 2 0 0 1 2-2h24a2 2 0 0 1 2 2v14a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3z" fill="#10302a" />
    <path d="M2 10a2 2 0 0 1 2-2h24a2 2 0 0 1 2 2v1.5H2z" fill="#3e8e6b" />
  </svg>
);

function Header({ view, go }) {
  return (
    <aside className="header">
      <a className="brand" href="#home" onClick={(e) => { e.preventDefault(); go("home"); }} aria-label="Home">
        <img src="/images/avatar.png" alt="" width="48" height="48" />
        <span>{profile.name.split(" ")[0]}</span>
      </a>
      <nav className="folders" aria-label="Main">
        {nav.map(([id, label]) => (
          <a
            key={id}
            href={`#${id}`}
            onClick={(e) => { e.preventDefault(); go(id); }}
            className={view === id ? "selected" : ""}
            aria-current={view === id ? "page" : undefined}
          >
            <Folder />
            <span>{label}</span>
          </a>
        ))}
      </nav>
    </aside>
  );
}

function RotatingRole() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const timer = setInterval(() => setI((n) => (n + 1) % profile.roles.length), 2500);
    return () => clearInterval(timer);
  }, []);
  return <span key={i} className="role-word">{profile.roles[i]}</span>;
}

function Hero({ go }) {
  return (
    <section className="hero" id="home">
      <div className="hero-text">
        <p className="hello">Hi, I'm</p>
        <h1>{profile.name}</h1>
        <p className="role"><RotatingRole /></p>
        <p className="lead">{profile.intro}</p>
        <div className="actions">
          <a className="btn primary" href={profile.cv} download>Download CV</a>
          <a className="btn" href="#projects" onClick={(e) => { e.preventDefault(); go("projects"); }}>See my projects</a>
        </div>
        <div className="socials">
          {[
            ["linkedin", "LinkedIn"],
            ["github", "GitHub"],
            ["medium", "Medium"],
            ["figma", "Figma"],
          ].map(([k, label]) => (
            <a key={k} href={profile.links[k]} target="_blank" rel="noreferrer" title={label}>
              <img src={`/images/${k}.png`} alt={label} width="28" height="28" />
            </a>
          ))}
        </div>
      </div>
      <div className="hero-photo">
        <span className="sun" aria-hidden="true" />
        <img src="/images/profile.png" alt="Portrait of Pathum Siyambalapitiya" />
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="section" id="about">
      <h2>About me</h2>
      <div className="about-grid">
        <p className="about-text">{profile.about}</p>
        <ol className="timeline" aria-label="Education">
          {education.map((e) => (
            <li key={e.title}>
              <span className="years">{e.years}</span>
              <strong>{e.title}</strong>
              <span>{e.place}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section className="section" id="skills">
      <h2>Skills</h2>
      <p className="sub">My strongest skill is picking up new technologies quickly.</p>
      <div className="skill-groups">
        {skills.map((g) => (
          <div className="skill-group" key={g.group}>
            <h3>{g.group}</h3>
            <ul>
              {g.items.map((s) => (
                <li key={s.name}>
                  <span><img src={`/images/${s.icon}`} alt="" width="16" height="16" /></span>
                  {s.name}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section className="section" id="projects">
      <h2>Projects</h2>
      <p className="sub">
        From Java and JavaFX desktop apps to full-stack web applications built with Spring Boot, React, Node.js, MySQL and MongoDB.
      </p>
      <div className="projects">
        {projects.map((p) => (
          <article key={p.title} className="project">
            <h3>{p.title}</h3>
            <p>{p.text}</p>
            <ul>{p.tags.map((t) => <li key={t}>{t}</li>)}</ul>
            <div className="project-links">
              {p.links.map((l) => (
                <a key={l.href} href={l.href} target="_blank" rel="noreferrer">
                  {l.label} <Icon d={icons.arrow} />
                </a>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Gallery() {
  const [tab, setTab] = useState(gallery[0].id);
  const [open, setOpen] = useState(null); // {images, index}
  const current = gallery.find((g) => g.id === tab);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") setOpen((o) => ({ ...o, index: (o.index + 1) % o.images.length }));
      if (e.key === "ArrowLeft") setOpen((o) => ({ ...o, index: (o.index - 1 + o.images.length) % o.images.length }));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <section className="section" id="gallery">
      <h2>Gallery</h2>
      <div className="tabs" role="tablist">
        {gallery.map((g) => (
          <button key={g.id} role="tab" aria-selected={tab === g.id} onClick={() => setTab(g.id)}>
            {g.tab}
          </button>
        ))}
      </div>
      <div className="gallery-body" role="tabpanel">
        <div>
          <h3>{current.title}</h3>
          <p>{current.text}</p>
        </div>
        <div className="photos">
          {current.images.map((src, i) => (
            <button key={src} onClick={() => setOpen({ images: current.images, index: i })} aria-label={`Open photo ${i + 1} of ${current.title}`}>
              <img src={src} alt={`${current.title}, photo ${i + 1}`} loading="lazy" />
            </button>
          ))}
        </div>
      </div>
      {open && (
        <div className="lightbox" role="dialog" aria-modal="true" onClick={() => setOpen(null)}>
          <button className="close" onClick={() => setOpen(null)} aria-label="Close"><Icon d={icons.close} /></button>
          <img src={open.images[open.index]} alt="" onClick={(e) => e.stopPropagation()} />
        </div>
      )}
    </section>
  );
}

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });
  const send = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio message from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\nFrom: ${form.name} (${form.email})`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };
  return (
    <section className="section contact" id="contact">
      <div>
        <h2>Let's work together</h2>
        <p className="sub">I'm available for freelance work. Send a message or give me a call.</p>
        <ul className="contact-list">
          <li><Icon d={icons.mail} /><a href={`mailto:${profile.email}`}>{profile.email}</a></li>
          <li><Icon d={icons.phone} /><a href={`tel:${profile.phone}`}>{profile.phone}</a></li>
        </ul>
      </div>
      <form onSubmit={send}>
        <label>Name<input required value={form.name} onChange={set("name")} autoComplete="name" /></label>
        <label>Email<input required type="email" value={form.email} onChange={set("email")} autoComplete="email" /></label>
        <label>Message<textarea required rows="5" value={form.message} onChange={set("message")} /></label>
        <button className="btn primary" type="submit">Send message</button>
      </form>
    </section>
  );
}

const views = { about: About, skills: Skills, projects: Projects, gallery: Gallery, contact: Contact };
const fromHash = () => {
  const h = window.location.hash.slice(1);
  return nav.some(([id]) => id === h) ? h : "home";
};

export default function App() {
  const [view, setView] = useState(fromHash);

  const go = (id) => {
    window.history.pushState(null, "", `#${id}`);
    setView(id);
    window.scrollTo(0, 0);
  };

  useEffect(() => {
    const onPop = () => { setView(fromHash()); window.scrollTo(0, 0); };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  const Page = views[view];
  const titles = Object.fromEntries(nav);
  useEffect(() => {
    document.title = view === "home" ? `${profile.name} | ${profile.role}` : `${titles[view]} | ${profile.name}`;
  }, [view]);

  return (
    <>
      <Header view={view} go={go} />
      <main key={view} className="page">
        {Page ? <Page /> : <Hero go={go} />}
      </main>
    </>
  );
}
