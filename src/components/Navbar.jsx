import { useState } from "react";

export default function Navbar() {
  const [lang, setLang] = useState("EN");

  return (
    <nav className="navbar">
      <div className="navbar-logo">
        <div className="logo-icon">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <rect x="3" y="3" width="7" height="7" rx="1" />
            <rect x="14" y="3" width="7" height="7" rx="1" />
            <rect x="3" y="14" width="7" height="7" rx="1" />
            <rect x="14" y="14" width="7" height="7" rx="1" />
          </svg>
        </div>
        <span className="logo-text">DistressStock</span>
      </div>
      <div className="lang-switcher">
        <button
          className={`lang-btn ${lang === "EN" ? "lang-active" : ""}`}
          onClick={() => setLang("EN")}
        >
          EN
        </button>
        <button
          className={`lang-btn ${lang === "RU" ? "lang-active" : ""}`}
          onClick={() => setLang("RU")}
        >
          RU
        </button>
      </div>
    </nav>
  );
}
