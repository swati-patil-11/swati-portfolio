import { contacts } from "../data/portfolio";

function Contact() {
  return (
    <section className="section contact-section" id="contact">
      <div className="section-heading split-heading">
        <div>
          <p className="eyebrow">06 / CONTACT</p>
          <h2>Let's build something</h2>
        </div>
        <p>
          Open to internships and entry-level software, backend, or Android
          engineering roles. Email is the fastest way to reach me.
        </p>
      </div>

      <div className="contact-grid">
        {contacts.map((contact) => (
          <a
            key={contact.label}
            href={contact.href}
            className="contact-card"
            target={contact.external ? "_blank" : undefined}
            rel={contact.external ? "noopener noreferrer" : undefined}
          >
            <div className="contact-icon" aria-hidden="true">
              {contact.icon}
            </div>

            <div className="contact-info">
              <p className="contact-label">{contact.label}</p>
              <p className="contact-value">{contact.value}</p>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}

export default Contact;
