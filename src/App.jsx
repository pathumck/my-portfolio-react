import { useState } from "react";
import { profile } from "./data.js";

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

export default function App() {
  const [view, setView] = useState("home");

  const go = (id) => {
    window.history.pushState(null, "", `#${id}`);
    setView(id);
    window.scrollTo(0, 0);
  };

  return (
    <>
      <Header view={view} go={go} />
      <main key={view} className="page" />
    </>
  );
}
