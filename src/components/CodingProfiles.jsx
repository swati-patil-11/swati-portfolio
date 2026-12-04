import { codingProfiles } from "../data/portfolio";

function CodingProfiles() {
  return (
    <section className="section" id="coding">
      <div className="section-heading">
        <p className="eyebrow">03 / PROOF OF PRACTICE</p>
        <h2>Consistent problem solving</h2>
        <p>
          Keeping data structures, algorithms, and Java fundamentals sharp
          across competitive programming and coding platforms.
        </p>
      </div>

      <div className="coding-grid">
        {codingProfiles.map((item) => (
          <a
            key={item.platform}
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            className="coding-card"
          >
            <div className="coding-top">
              <span className="coding-badge">{item.badge}</span>
              <span className="coding-handle">{item.handle}</span>
            </div>

            <div className="coding-metric">
              <strong>{item.metric}</strong>
              <span>{item.metricLabel}</span>
            </div>

            <h3>{item.platform}</h3>
            <p>{item.detail}</p>

            <span className="project-link">View profile ↗</span>
          </a>
        ))}
      </div>
    </section>
  );
}

export default CodingProfiles;

