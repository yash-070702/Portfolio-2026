import { useState, useCallback } from "react";
import "./styles/Work.css";
import WorkImage from "./WorkImage";
import { MdArrowBack, MdArrowForward, MdArrowOutward } from "react-icons/md";

const projects = [
  {
    title: "Codash",
    category: "Coding Journey Tracker",
    tools: "Next.js, TypeScript, Zustand, MongoDB, GraphQL, OpenAI API",
    impact:
      "Aggregates coding profiles across 4+ platforms and adds AI-powered insights for faster problem-solving.",
    image: "/images/Codash.png",
    link: "https://codash-next.vercel.app/",
    source: "https://github.com/yash-070702",
  },
  {
    title: "StudyNotion",
    category: "EdTech Platform",
    tools: "React.js, Node.js, Express, MongoDB, Cloudinary, Razorpay",
    impact:
      "Full-stack learning platform with secure payments, course flows, media uploads, and role-based access.",
    image: "/images/StudyNotion.png",
    link: "https://studynotion-yash-aggarwal.vercel.app/",
    source: "https://github.com/yash-070702",
  },
  {
    title: "KTS Website",
    category: "Technical Society Website",
    tools: "React.js, Node.js, Express.js, MongoDB, Tailwind CSS",
    impact:
      "Responsive society platform optimized for student events, registrations, and faster departmental updates.",
    image: "/images/KTS.jpg",
    link: "https://kts-website.netlify.app/",
    source: "https://github.com/yash-070702",
  },
  {
    title: "Unified Code",
    category: "Collaborative Code Editor",
    tools: "React.js, Node.js, Express.js, MongoDB, Tailwind CSS",
    impact:
      "Collaborative code editor built for real-time syncing, team sessions, and scalable developer workflows.",
    image: "/images/Unified-code.png",
    link: "https://unified-code-client.vercel.app/",
    source: "https://github.com/yash-070702",
  },
];

const Work = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const goToSlide = useCallback(
    (index: number) => {
      if (isAnimating) return;
      setIsAnimating(true);
      setCurrentIndex(index);
      setTimeout(() => setIsAnimating(false), 500);
    },
    [isAnimating]
  );

  const goToPrev = useCallback(() => {
    const newIndex =
      currentIndex === 0 ? projects.length - 1 : currentIndex - 1;
    goToSlide(newIndex);
  }, [currentIndex, goToSlide]);

  const goToNext = useCallback(() => {
    const newIndex =
      currentIndex === projects.length - 1 ? 0 : currentIndex + 1;
    goToSlide(newIndex);
  }, [currentIndex, goToSlide]);

  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <h2>
          My <span>Work</span>
        </h2>

        <div className="carousel-wrapper">
          <button
            className="carousel-arrow carousel-arrow-left"
            onClick={goToPrev}
            aria-label="Previous project"
            data-cursor="disable"
          >
            <MdArrowBack />
          </button>
          <button
            className="carousel-arrow carousel-arrow-right"
            onClick={goToNext}
            aria-label="Next project"
            data-cursor="disable"
          >
            <MdArrowForward />
          </button>

          <div className="carousel-track-container">
            <div
              className="carousel-track"
              style={{
                transform: `translateX(-${currentIndex * 100}%)`,
              }}
            >
              {projects.map((project, index) => (
                <div className="carousel-slide" key={project.title}>
                  <div className="carousel-content">
                    <div className="carousel-info">
                      <div className="carousel-number">
                        <h3>0{index + 1}</h3>
                      </div>
                      <div className="carousel-details">
                        <h4>{project.title}</h4>
                        <p className="carousel-category">
                          {project.category}
                        </p>
                        <div className="carousel-tools">
                          <span className="tools-label">Tools & Features</span>
                          <p>{project.tools}</p>
                        </div>
                        <p className="carousel-impact">{project.impact}</p>
                        <div className="project-actions">
                          <a
                            href={project.link}
                            target="_blank"
                            rel="noreferrer"
                            data-cursor="disable"
                          >
                            Live Demo <MdArrowOutward />
                          </a>
                          <a
                            href={project.source}
                            target="_blank"
                            rel="noreferrer"
                            data-cursor="disable"
                          >
                            GitHub <MdArrowOutward />
                          </a>
                        </div>
                      </div>
                    </div>
                    <div className="carousel-image-wrapper">
                      <WorkImage
                        image={project.image}
                        alt={project.title}
                        link={project.link}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="carousel-dots">
            {projects.map((project, index) => (
              <button
                key={project.title}
                className={`carousel-dot ${
                  index === currentIndex ? "carousel-dot-active" : ""
                }`}
                onClick={() => goToSlide(index)}
                aria-label={`Go to project ${index + 1}`}
                data-cursor="disable"
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Work;
