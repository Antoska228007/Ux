import { useEffect, useRef } from "react";
import { pageLabels } from "../navigation";
import ContactInfo from "./ContactInfo";

export default function Footer({ expanded, toggleContacts }: {
  expanded: boolean;
  toggleContacts: () => void;
}) {
  const panel = useRef<HTMLElement>(null);
  const content = useRef<HTMLDivElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const footer = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!expanded || !panel.current || !content.current) return;
    const section = panel.current;
    const clip = content.current;
    const scrollToFooter = () => footer.current?.scrollIntoView({ block: "end", behavior: "instant" });
    const frame = requestAnimationFrame(() => {
      heading.current?.focus({ preventScroll: true });
      scrollToFooter();
    });

    // Keep the footer in view while the contact section grows above it.
    const observer = new ResizeObserver(() => {
      scrollToFooter();
      if (section.clientHeight >= clip.scrollHeight) observer.disconnect();
    });
    observer.observe(section);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [expanded]);

  return (
    <>
      <section
        id="site-contacts"
        ref={panel}
        className="footer-contacts disclosure-panel"
        data-expanded={expanded}
        inert={!expanded}
        aria-hidden={!expanded}
        aria-labelledby="site-contacts-title"
      >
        <div className="disclosure-clip" ref={content}>
          <div className="footer-contacts-inner">
            <h2 id="site-contacts-title" ref={heading} tabIndex={-1}>Kontaktovať nás</h2>
            <ContactInfo />
          </div>
        </div>
      </section>
      <footer className="site-footer" ref={footer}>
        <div className="footer-inner">
          <div>
            <strong>ZDRAVIE</strong>
            <p>Prototyp objednávania na vyšetrenia · 2026</p>
          </div>
          <nav aria-label="Odkazy v päte">
            <a href="#exams">{pageLabels.exams}</a>
            <a href="#appointments">{pageLabels.appointments}</a>
            <a href="#about">{pageLabels.about}</a>
            <button type="button" aria-expanded={expanded} aria-controls="site-contacts" onClick={toggleContacts}>
              <span aria-hidden="true">☎︎</span>
              <span>Kontakt</span>
            </button>
          </nav>
        </div>
      </footer>
    </>
  );
}
