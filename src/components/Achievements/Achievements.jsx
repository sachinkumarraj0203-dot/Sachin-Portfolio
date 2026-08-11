import "./Achievements.css";

function Achievements() {
  const achievements = [
    {
      number: "01",
      title: "CodeChef Problem Solving",
      description:
        "Solved 400+ coding problems on CodeChef, strengthening problem-solving and algorithmic thinking skills.",
      type: "Achievement",
    },
    {
      number: "02",
      title: "NPTEL Programming in Java",
      description:
        "Successfully completed NPTEL Programming in Java certification with an Elite grade and 73% score.",
      type: "Certification",
    },
    {
      number: "03",
      title: "Foundations of Cybersecurity",
      description:
        "Completed the Foundations of Cybersecurity certification and developed an understanding of fundamental cybersecurity concepts.",
      type: "Certification",
    },
    {
      number: "04",
      title: "WordPress Certification",
      description:
        "Completed a WordPress certification covering fundamental website development and content management concepts.",
      type: "Certification",
    },
  ];

  return (
    <section className="achievements" id="achievements">
      <div className="achievements-container">

        <div className="section-heading">
          <p>ACHIEVEMENTS & CERTIFICATIONS</p>

          <h2>
            My <span>Achievements</span>
          </h2>

          <div className="heading-line"></div>

          <p className="heading-description">
            Certifications and achievements that reflect my continuous
            learning, technical growth and problem-solving skills.
          </p>
        </div>

        <div className="achievements-grid">
          {achievements.map((item) => (
            <article className="achievement-card" key={item.number}>

              <div className="achievement-top">
                <span className="achievement-number">
                  {item.number}
                </span>

                <span className="achievement-type">
                  {item.type}
                </span>
              </div>

              <div className="achievement-icon">
                {item.type === "Achievement" ? "🏆" : "📜"}
              </div>

              <h3>{item.title}</h3>

              <p>{item.description}</p>

            </article>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Achievements;