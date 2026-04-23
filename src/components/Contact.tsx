import { MdArrowOutward, MdCopyright } from "react-icons/md";
import "./styles/Contact.css";

const Contact = () => {
  return (
    <div className="contact-section section-container" id="contact">
      <div className="contact-container">
        <h3>Contact</h3>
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
        <div className="contact-flex">
          <div className="contact-box">
            <h4>Connect</h4>
            <p>
              <a
                href="mailto:yashaggarwal2002.ya@gmail.com"
                target="_blank"
                rel="noreferrer"
                data-cursor="disable"
              >
                yashaggarwal2002.ya@gmail.com
              </a>
            </p>
            <p>+91-8273230778</p>
            <h4>Education</h4>
            <p>
              B.Tech Computer Science Engineering, KIET Group of Institutions -
              8.85 CGPA, 2022-2026
            </p>
            <p>Senior Secondary School, Lord Mahavira Academy - 93%, 2021</p>
          </div>
          <div className="contact-box">
            <h4>Social</h4>
            <a
              href="https://github.com/yash-070702"
              target="_blank"
              rel="noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              GitHub <MdArrowOutward />
            </a>
            <a
              href="https://linkedin.com/in/yash-kumar-aggarwal-519658265/"
              target="_blank"
              rel="noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              LinkedIn <MdArrowOutward />
            </a>
            <a
              href="https://portfolio-2-git-main-yash-kumar-aggarwals-projects.vercel.app/"
              target="_blank"
              rel="noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              Portfolio <MdArrowOutward />
            </a>
            <a
              href="mailto:yashaggarwal2002.ya@gmail.com"
              target="_blank"
              rel="noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              Email <MdArrowOutward />
            </a>
          </div>
          <div className="contact-box">
            <h2>
              Designed and Developed <br /> by <span>Yash Aggarwal</span>
            </h2>
            <h5>
              <MdCopyright /> 2026
            </h5>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
