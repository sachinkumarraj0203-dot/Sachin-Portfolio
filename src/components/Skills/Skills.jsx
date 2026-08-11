import "./Skills.css";

function Skills() {
  const skillGroups = [
    {
      title: "Languages",
      icon: "💻",
      skills: ["Java", "JavaScript", "Python", "HTML", "CSS"],
    },
    {
      title: "Frontend",
      icon: "🎨",
      skills: ["React.js", "HTML", "CSS", "Bootstrap"],
    },
    {
      title: "Backend",
      icon: "⚙️",
      skills: ["Node.js", "Express.js"],
    },
    {
      title: "Database",
      icon: "🗄️",
      skills: ["MongoDB"],
    },
    {
      title: "Core Concepts",
      icon: "🧠",
      skills: ["DSA", "OOPs", "DBMS", "Operating Systems"],
    },
    {
      title: "Tools",
      icon: "🛠️",
      skills: ["Git", "GitHub", "VS Code"],
    },
  ];

  return (
    <section className="skills" id="skills">
      <div className="skills-container">

        {/* Heading */}
        <div className="section-heading">
          <p>MY SKILLS</p>

          <h2>
            Technical <span>Skills</span>
          </h2>

          <div className="heading-line"></div>

          <p className="heading-description">
            Technologies and concepts I use to build modern,
            responsive and scalable applications.
          </p>
        </div>

        {/* Skills */}
        <div className="skills-grid">
          {skillGroups.map((group) => (
            <div className="skill-card" key={group.title}>

              <div className="skill-card-header">
                <div className="skill-icon">
                  {group.icon}
                </div>

                <h3>{group.title}</h3>
              </div>

              <div className="skill-list">
                {group.skills.map((skill) => (
                  <span className="skill-tag" key={skill}>
                    {skill}
                  </span>
                ))}
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Skills;