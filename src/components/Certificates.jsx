import { badges, certificates } from "../data/portfolio";

function Certificates() {
  return (
    <section className="section" id="certificates">
      <div className="section-heading split-heading">
        <div>
          <p className="eyebrow">05 / CREDENTIALS</p>
          <h2>Certifications & badges</h2>
        </div>
        <p>
          Verified credentials in Java, Spring Boot, Android development, and
          cloud computing.
        </p>
      </div>

      <div className="certificates-grid">
        {certificates.map((certificate) => (
          <article className="certificate-card" key={certificate.credentialId}>
            <div className="certificate-icon" aria-hidden="true">
              ✓
            </div>

            <div className="certificate-content">
              <div className="certificate-year">{certificate.year}</div>

              <h3>{certificate.title}</h3>

              <p className="certificate-org">{certificate.organization}</p>

              <p>{certificate.description}</p>

              <p className="certificate-id">ID: {certificate.credentialId}</p>

              {certificate.link ? (
                <a
                  href={certificate.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="certificate-link"
                >
                  View certificate ↗
                </a>
              ) : (
                <span className="certificate-link">
                  Certificate link coming soon
                </span>
              )}
            </div>
          </article>
        ))}
      </div>

      <div className="badges-block">
        <p className="eyebrow">SKILL & MILESTONE BADGES</p>
        <div className="badges-grid">
          {badges.map((badge) => (
            <a
              key={badge.title}
              href={badge.link}
              target="_blank"
              rel="noopener noreferrer"
              className="badge-card"
            >
              <div className="certificate-icon" aria-hidden="true">
                ★
              </div>
              <div className="certificate-content">
                <div className="certificate-year">{badge.issuer}</div>
                <h3>{badge.title}</h3>
                <p>{badge.description}</p>
                <span className="certificate-link">View badge ↗</span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Certificates;
