import { useState, useEffect } from "react";
import "../styles/NavMenu.css";

const links = [
  ["Home", "home"],
  ["About me", "about"],
  ["Projects", "projects"],
  ["Contact", "contact"],
];

export default function NavMenu() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const sections = links.map(([, id]) => document.getElementById(id)).filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { threshold: 0.5 }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  const handleClick = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setOpen(false);
  };

  return (
    <nav>
      <button
        className={`nav-toggle ${open ? "open" : ""}`}
        onClick={() => setOpen(!open)}
        aria-label="Menu"
      >
        <span />
        {!open && <span />}
        {!open && <span />}
      </button>

      {open && (
        <div className="nav-dropdown">
          {links.map(([label, id]) => (
            <button
              key={id}
              className={active === id ? "active" : ""}
              onClick={() => handleClick(id)}
            >
              {label}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
}
