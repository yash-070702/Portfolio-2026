import { MouseEvent, PropsWithChildren } from "react";
import { smoother } from "./Navbar";
import "./styles/Landing.css";

const Landing = ({ children }: PropsWithChildren) => {
  const openResume = () => {
    window.open("/Yash_Kumar_Aggarwal_Resume.pdf", "_blank", "noopener,noreferrer");
  };

  const scrollToWork = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    if (window.innerWidth > 1024 && smoother) {
      smoother.scrollTo("#work", true, "top top");
      return;
    }
    document.getElementById("work")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <div className="landing-section" id="landingDiv">
        <div className="landing-container">
          <div className="landing-intro">
            <h2>Hello! I'm</h2>
            <h1>
              YASH
              <br />
              <span>AGGARWAL</span>
            </h1>
          </div>
          <div className="landing-visual">{children}</div>
          <div className="landing-info">
            <h3>Full Stack Developer</h3>
            <h2 className="landing-info-h2">Agentic AI Developer</h2>
            <h2>SDE Enthusiast</h2>
            <div className="landing-actions">
              <button
                type="button"
                onClick={openResume}
                data-cursor="disable"
              >
                Resume
              </button>
              <a href="#work" onClick={scrollToWork} data-cursor="disable">
                View Work
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Landing;
