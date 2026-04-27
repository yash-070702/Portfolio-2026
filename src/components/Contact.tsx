import { MdArrowOutward, MdCopyright } from "react-icons/md";
import "./styles/Contact.css";

const socialLinks = [
  {
    label: "GitHub",
    href: "https://github.com/yash-070702",
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/in/yash-kumar-aggarwal-519658265/",
  },
  {
    label: "Portfolio",
    href: "https://portfolio-2-git-main-yash-kumar-aggarwals-projects.vercel.app/",
  },
];

const quickFacts = [
  {
    title: "Email",
    value: "yashaggarwal2002.ya@gmail.com",
    href: "mailto:yashaggarwal2002.ya@gmail.com",
  },
  {
    title: "Phone",
    value: "+91-8273230778",
    href: "tel:+918273230778",
  },
  {
    title: "Education",
    value: "B.Tech CSE, KIET Group of Institutions - 8.85 CGPA",
  },
  {
    title: "Availability",
    value: "Open to full-time software roles and backend/full-stack opportunities",
  },
];

const Contact = () => {
  return (
    <section className="contact-section section-container" id="contact">
      <div className="contact-container">
        <div className="contact-hero">
          <div className="contact-heading">
            <p>Contact</p>
            <h2>
              Let&apos;s build something <span>useful</span>
            </h2>
          </div>
          <div className="contact-copy">
            <p>
              I enjoy building clean full-stack products, production-ready APIs,
              and AI-driven workflows. Reach out for software engineering roles,
              freelance work, or product collaborations.
            </p>
          </div>
        </div>

        <div className="contact-actions">
          <a href="mailto:yashaggarwal2002.ya@gmail.com" data-cursor="disable">
            Email Me <MdArrowOutward />
          </a>
          <a
            href="/Yash_Kumar_Aggarwal_Resume.pdf"
            target="_blank"
            rel="noreferrer"
            data-cursor="disable"
          >
            Resume <MdArrowOutward />
          </a>
          <a
            href="https://linkedin.com/in/yash-kumar-aggarwal-519658265/"
            target="_blank"
            rel="noreferrer"
            data-cursor="disable"
          >
            LinkedIn <MdArrowOutward />
          </a>
        </div>

        <div className="contact-grid">
          <div className="contact-facts">
            {quickFacts.map((item) => (
              <div className="contact-fact" key={item.title}>
                <span>{item.title}</span>
                {item.href ? (
                  <a href={item.href} data-cursor="disable">
                    {item.value}
                  </a>
                ) : (
                  <p>{item.value}</p>
                )}
              </div>
            ))}
          </div>

          <div className="contact-links">
            <span className="contact-links-label">Find me online</span>
            {socialLinks.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noreferrer"
                data-cursor="disable"
                className="contact-social"
              >
                {item.label} <MdArrowOutward />
              </a>
            ))}
          </div>
        </div>

        <div className="contact-footer">
          <h3>
            Designed and developed by <span>Yash Aggarwal</span>
          </h3>
          <p>
            <MdCopyright /> 2026
          </p>
        </div>
      </div>
    </section>
  );
};

export default Contact;
