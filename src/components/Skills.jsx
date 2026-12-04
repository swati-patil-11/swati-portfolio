import { skillGroups } from "../data/portfolio";

function Skills() {
  return (
    <section className="section" id="skills">
      <div className="section-heading">
        <p className="eyebrow">02 / SKILLS</p>
        <h2>Tools I build with</h2>
        <p>
          A practical stack for backend services, Android development, and core
          computer science.
        </p>
      </div>

      <div className="skills-grid">
        {skillGroups.map((group) => (
          <div className="skill-card" key={group.title}>
            <div className="skill-card-head">
              <p className="skill-title">{group.title}</p>
              <span className="skill-icon" aria-hidden="true">
                {group.icon}
              </span>
            </div>

            <div className="skill-tags">
              {group.skills.map((skill) => (
                <span key={skill} className="skill-tag">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
