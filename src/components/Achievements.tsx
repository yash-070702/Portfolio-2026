import "./styles/Achievements.css";

const achievements = [
  {
    value: "750+",
    label: "DSA problems solved",
  },
  {
    value: "0.06%",
    label: "Selected from applicants nationwide for Infosys Power Internship",
  },
  {
    value: "70+",
    label: "Students mentored in full-stack development",
  },
  {
    value: "500+",
    label: "Users reached through student tech projects",
  },
];

const Achievements = () => {
  return (
    <section className="achievements-section section-container">
      <div className="achievements-heading">
        <p>Highlights</p>
        <h2>
          Proof that the work <span>ships</span>
        </h2>
      </div>
      <div className="achievements-grid">
        {achievements.map((item) => (
          <div className="achievement-item" key={item.label}>
            <strong>{item.value}</strong>
            <span>{item.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Achievements;
