import "./Experience.css";

function Experience() {
  return (
    <section className="experience" id="experience">
      <div className="experience-container">

        {/* Section Heading */}
        <div className="section-heading">
          <p>MY EXPERIENCE</p>

          <h2>
            Work <span>Experience</span>
          </h2>

          <div className="heading-line"></div>

          <p className="heading-description">
            My professional experience and practical exposure
            to web development.
          </p>
        </div>

        {/* Experience Timeline */}
        <div className="experience-timeline">

          <div className="experience-item">

            <div className="experience-dot"></div>

            <div className="experience-card">

              <div className="experience-header">

                <div>
                  <span className="experience-date">
                    10 Feb 2026 – 10 Mar 2026
                  </span>

                  <h3>
                    Web Development Intern
                  </h3>

                  <h4>
                    CodAlpha
                  </h4>
                </div>

                <span className="experience-badge">
                  Internship
                </span>

              </div>

              <p className="experience-description">
                Worked as a Web Development Intern and gained
                practical experience in building and improving
                web-based projects.
              </p>

              <div className="experience-skills">

                <span>HTML</span>
                <span>CSS</span>
                <span>JavaScript</span>
                <span>Web Development</span>

              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default Experience;