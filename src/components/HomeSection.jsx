import { useState, useEffect } from "react";
import "../styles/HomeSection.css";
import fotoPerfil from "./assets/foto_recortada.png";

export default function HomeSection({ onKnowMe }) {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setTimeout(() => setLoaded(true), 100);
  }, []);

  return (
    <section id="home" className="home-section">
      <div className="home-blob-bg" />

      <div className="home-container">
        {/* FOTO */}
        <div className={`home-photo ${loaded ? "loaded" : ""}`}>
          <img
            src={fotoPerfil}
            alt="Ana Pinto"
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "center top",
            }}
          />
        </div>

        {/* TEXTO */}
        <div className={`home-text ${loaded ? "loaded" : ""}`}>
          <p className="greeting">Hello! I'm</p>
          <h1>
            Ana <span>Pinto</span>
          </h1>
          <p className="role">
            Front-<span>End</span> Developer
          </p>
          <button className="home-cta" onClick={() => onKnowMe()}>
            Know me better ↓
          </button>
        </div>
      </div>
    </section>
  );
}
