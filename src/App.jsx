import "./styles/global.css";
import NavMenu from "./components/NavMenu";
import HomeSection from "./components/HomeSection";
import AboutSection from "./components/AboutSection";
import ProjectsSection from "./components/ProjectsSection";
import ContactSection from "./components/ContactSection";

export default function App() {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div style={{ fontFamily: "'Lexend Deca', sans-serif" }}>
      <NavMenu />
      <HomeSection onKnowMe={() => scrollTo("about")} />
      <AboutSection />
      <ProjectsSection />
      <ContactSection />
    </div>
  );
}
