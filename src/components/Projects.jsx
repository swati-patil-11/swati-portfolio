import { profiles, projects } from "../data/portfolio";

function Projects() {
  return (
    <section className="section" id="projects">
      <div className="section-heading split-heading">
        <div>
          <p className="eyebrow">04 / PROJECTS</p>
          <h2>Selected work</h2>
        </div>
        <p>
          End-to-end systems where I designed the data model, backend or mobile
          architecture, payments, and user experience.
        </p>
      </div>

      <div className="projects-grid">
        {projects.map((project) => (
          <article className="project-card" key={project.title}>
            <div className="project-header">
              <div className="project-meta-left">
                <div className="project-icon" aria-hidden="true">
                  {project.index}
                </div>
                <span className="project-subtitle">{project.subtitle}</span>
              </div>
              <span className="project-date">{project.date}</span>
            </div>

            <h3>{project.title}</h3>

            <p>{project.description}</p>

            <div className="project-tags">
              {project.technologies.map((technology) => (
                <span key={technology} className="project-tag">
                  {technology}
                </span>
              ))}
            </div>

            <div className="project-footer">
              {project.github ? (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-link"
                >
                  View source on GitHub ↗
                </a>
              ) : (
                <span className="project-link project-link-muted">
                  Repository link coming soon
                </span>
              )}
            </div>
          </article>
        ))}
      </div>

      <div className="section-footer-link">
        <a
          href={profiles.github}
          target="_blank"
          rel="noopener noreferrer"
          className="secondary-button"
        >
          Explore all repositories on GitHub ↗
        </a>
      </div>
    </section>
  );
}

export default Projects;
