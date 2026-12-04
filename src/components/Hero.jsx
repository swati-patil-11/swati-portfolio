import { heroHighlights, profiles } from "../data/portfolio";

function Hero() {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <section className="hero" id="home">
      <div className="hero-glow" aria-hidden="true"></div>
      <div className="hero-grid-bg" aria-hidden="true"></div>

      <div className="hero-shell">
        <div className="hero-grid">
          <div className="hero-copy">
            <div className="availability">
              <span aria-hidden="true"></span>
              Open to internships & new grad roles
            </div>

            <h1>
              Swati <span>Patil</span>
            </h1>

            <h2>Java Developer · Spring Boot · Android</h2>

            <p className="hero-description">
              Final-year Computer Science student crafting dependable backend
              services and end-to-end Android applications. Focused on clean
              architecture, strong DSA fundamentals, and shipping software that
              solves real problems.
            </p>

            <div className="hero-buttons">
              <button
                type="button"
                className="primary-button"
                onClick={() => scrollTo("projects")}
              >
                View projects ↗
              </button>

              <button
                type="button"
                className="secondary-button"
                onClick={() => scrollTo("contact")}
              >
                Contact me
              </button>

              <a
                className="secondary-button"
                href={profiles.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub ↗
              </a>

              <a
                className="secondary-button"
                href={profiles.linkedin}
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn ↗
              </a>
            </div>
          </div>

          <div className="hero-visual">
            <div className="code-window">
              <div className="window-bar">
                <div className="window-dots" aria-hidden="true">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
                <span className="window-title">SwatiPatil.java</span>
              </div>

              <pre className="code-body">
                <code>
                  <span className="tok-kw">public class</span>{" "}
                  <span className="tok-cls">SwatiPatil</span> {"{\n"}
                  {"  "}
                  <span className="tok-kw">private final</span> String role ={" "}
                  <span className="tok-str">"Java & Backend Developer"</span>;
                  {"\n"}
                  {"  "}
                  <span className="tok-kw">private final</span> String[] stack ={" "}
                  {"{\n"}
                  {"    "}
                  <span className="tok-str">"Spring Boot"</span>,{" "}
                  <span className="tok-str">"MySQL"</span>,{" "}
                  <span className="tok-str">"Android"</span>
                  {"\n"}
                  {"  };\n\n"}
                  {"  "}
                  <span className="tok-kw">public</span> String{" "}
                  <span className="tok-fn">build</span>() {"{\n"}
                  {"    "}
                  <span className="tok-kw">return</span>{" "}
                  <span className="tok-str">"learn · architect · ship"</span>;
                  {"\n"}
                  {"  }\n"}
                  {"}"}
                </code>
              </pre>
            </div>

            <div className="focus-pill">
              <span className="focus-dot" aria-hidden="true"></span>
              <div>
                <small>CURRENTLY FOCUSED ON</small>
                <strong>Backend Engineering & DSA</strong>
              </div>
            </div>
          </div>
        </div>

        <div className="hero-highlights">
          {heroHighlights.map((item) => (
            <div className="highlight-card" key={item.label}>
              <strong>{item.value}</strong>
              <span>{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Hero;
