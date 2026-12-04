import { useEffect, useState } from "react";

const sections = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "coding", label: "Practice" },
  { id: "projects", label: "Projects" },
  { id: "certificates", label: "Credentials" },
  { id: "contact", label: "Contact" },
];

function Navbar() {
  const [active, setActive] = useState("about");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      {
        rootMargin: "-30% 0px -60% 0px",
      }
    );

    sections.forEach((section) => {
      const element = document.getElementById(section.id);
      if (element) {
        observer.observe(element);
      }
    });

    return () => observer.disconnect();
  }, []);

  const scrollTo = (id) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <header className="navbar">
      <div className="nav-container">
        <button
          type="button"
          className="logo"
          onClick={() => scrollTo("home")}
        >
          <span className="logo-mark" aria-hidden="true">
            SP
          </span>
          <span>Swati Patil</span>
        </button>

        <nav
          className={menuOpen ? "nav-links open" : "nav-links"}
          aria-label="Primary navigation"
        >
          {sections.map((section) => (
            <button
              type="button"
              key={section.id}
              onClick={() => scrollTo(section.id)}
              className={
                active === section.id ? "nav-link active" : "nav-link"
              }
            >
              {section.label}
            </button>
          ))}
        </nav>

        <div className="nav-actions">
          <button
            type="button"
            className="talk-button"
            onClick={() => scrollTo("contact")}
          >
            Let's talk
          </button>

          <button
            type="button"
            className="menu-button"
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
