import { useInView } from "../hooks/useInView";
import "../styles/ContactSection.css";

export default function ContactSection() {
  const [ref, inView] = useInView();

  return (
    <section id="contact" ref={ref} className="contact-section">
      <div className="contact-blob-bg" />

      <div className={`contact-content ${inView ? "visible" : ""}`}>
        <h2 className="contact-title">
          Contact <span>me</span>
        </h2>
        <p className="contact-subtitle">Let's work together!</p>

        <a href="mailto:ana.catarina317@gmail.com" className="contact-email">
          ana.catarina317@gmail.com
        </a>
      </div>
    </section>
  );
}
