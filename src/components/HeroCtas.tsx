import { useEffect, useState } from "react";
import { smoother } from "./Navbar";
import "./styles/HeroCtas.css";

const HeroCtas = () => {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const onScroll = () => {
      setIsVisible(window.scrollY < window.innerHeight * 0.55);
    };

    window.addEventListener("scroll", onScroll);
    onScroll();

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const openResume = () => {
    window.open("/Yash_Kumar_Aggarwal_Resume.pdf", "_blank", "noopener,noreferrer");
  };

  const scrollToWork = () => {
    if (smoother) {
      smoother.scrollTo("#work", true, "top top");
      return;
    }
    document.getElementById("work")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className={`hero-ctas ${!isVisible ? "hero-ctas-hidden" : ""}`}>
      <button type="button" onClick={openResume} data-cursor="disable">
        Resume
      </button>
      <button type="button" onClick={scrollToWork} data-cursor="disable">
        View Work
      </button>
    </div>
  );
};

export default HeroCtas;
