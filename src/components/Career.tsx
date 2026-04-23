import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Power Programmer</h4>
                <h5>Infosys - Agentic AI</h5>
              </div>
              <h3>NOW</h3>
            </div>
            <p>
              Training and working on agentic AI systems with LangChain and
              LangGraph. Developing an end-to-end automation pipeline for seamless
              data transfer from Oracle EBS to Oracle Fusion Cloud.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Freelance Web Developer</h4>
                <h5>Herbal Trends Veterinary Platform</h5>
              </div>
              <h3>2025</h3>
            </div>
            <p>
              Built a complete veterinary-focused website from scratch, including
              UI/UX and full-stack development, improving brand visibility,
              accessibility, reachability, and customer interaction.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Frontend Developer Intern</h4>
                <h5>Beyond Food - Clean Snack Brand</h5>
              </div>
              <h3>2025</h3>
            </div>
            <p>
              Developed and optimized a responsive ecommerce platform, improving
              page load speed by 30%, boosting product interaction, and aligning
              the customer experience with brand goals.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
