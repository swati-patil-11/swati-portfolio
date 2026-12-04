import { coursework, education, profiles } from "../data/portfolio";

const strengths = [
  {
    icon: "⚙",
    title: "Backend development",
    description:
      "Designing REST APIs, database schemas, and service layers with Spring Boot, Spring Data JPA, and MySQL.",
  },
  {
    icon: "▣",
    title: "Android apps",
    description:
      "Building full-stack Java & XML Android apps integrated with Firebase Auth, Realtime DB, and Razorpay.",
  },
  {
    icon: "🧩",
    title: "DSA & problem solving",
    description:
      "1,179+ problems solved on CodeChef and 141+ on LeetCode with strong object-oriented fundamentals.",
  },
  {
    icon: "☁",
    title: "Cloud foundations",
    description:
      "Oracle Cloud Infrastructure certified in Foundations and AI Foundations, plus Google Cloud skill badge.",
  },
];

function About() {
  return (
    <section className="section" id="about">
      <div className="section-heading">
        <p className="eyebrow">01 / ABOUT</p>
        <h2>Backend-minded, product-focused</h2>
        <p>
          Final-year B.Tech Computer Science and Engineering student with a
          strong foundation in Java, data structures, algorithms, and OOP.
          Experienced in building full-stack marketplaces, real-time booking
          platforms, and computer vision applications end to end.
        </p>
      </div>

      <div className="about-layout">
        <div className="about-main">
          <div className="about-grid">
            {strengths.map((item) => (
              <article className="about-card" key={item.title}>
                <div className="card-icon" aria-hidden="true">
                  {item.icon}
                </div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>

          <div className="coursework-box">
            <div className="coursework-header">
              <p className="skill-title">RELEVANT COURSEWORK</p>
              <div className="about-profile-links">
                <a
                  href={profiles.github}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub ↗
                </a>
                <a
                  href={profiles.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  LinkedIn ↗
                </a>
              </div>
            </div>
            <div className="skill-tags">
              {coursework.map((course) => (
                <span className="skill-tag" key={course}>
                  {course}
                </span>
              ))}
            </div>
          </div>
        </div>

        <aside className="education-panel" aria-label="Education timeline">
          <p className="skill-title">EDUCATION</p>
          <div className="timeline">
            {education.map((item) => (
              <article className="timeline-item" key={item.degree}>
                <span className="timeline-marker" aria-hidden="true"></span>
                <div className="timeline-body">
                  <span className="timeline-period">{item.period}</span>
                  <h3>{item.degree}</h3>
                  <p>{item.institution}</p>
                  <strong className="timeline-score">{item.score}</strong>
                </div>
              </article>
            ))}
          </div>
        </aside>
      </div>
    </section>
  );
}

export default About;
