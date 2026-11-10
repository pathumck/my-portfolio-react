import { useState } from "react";
import { profile, education, skills } from "./data.js";

const nav = [
  ["home", "Home"],
  ["about", "About"],
  ["skills", "Skills"],
  ["projects", "Projects"],
  ["gallery", "Gallery"],
  ["contact", "Contact"],
];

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

function Hero({ go }) {
  return (
    <section className="hero" id="home">
      <div className="hero-text">
        <p className="hello">Hi, I'm</p>
        <h1>{profile.name}</h1>
        <p className="role">{profile.role}</p>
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

const views = { about: About, skills: Skills };

export default function App() {
  const [view, setView] = useState("home");

  const go = (id) => {
    window.history.pushState(null, "", `#${id}`);
    setView(id);
    window.scrollTo(0, 0);
  };

  const Page = views[view];

  return (
    <>
      <Header view={view} go={go} />
      <main key={view} className="page">
        {Page ? <Page /> : <Hero go={go} />}
      </main>
    </>
  );
}
