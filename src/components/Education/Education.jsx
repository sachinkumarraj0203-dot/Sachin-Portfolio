import "./Education.css";

function Education() {
  return (
    <section className="education" id="education">
      <div className="education-container">

        {/* Section Heading */}

        <div className="section-heading">
          <p>MY EDUCATION</p>

          <h2>
            Education <span>Journey</span>
          </h2>

          <div className="heading-line"></div>

          <p className="heading-description">
            My academic background and educational journey.
          </p>
        </div>

        {/* Education Timeline */}

        <div className="education-timeline">

          {/* B.Tech */}

          <div className="education-item">

            <div className="education-dot"></div>

            <div className="education-card">

              <div className="education-card-top">

                <span className="education-year">
                  2023 – 2027
                </span>

                <span className="education-status">
                  Pursuing
                </span>

              </div>

              <h3>
                B.Tech — Computer Science and Engineering
              </h3>

              <h4>
                Raj Kumar Goel Institute of Technology
              </h4>

              <p>
                Pursuing Bachelor of Technology in Computer Science
                and Engineering with a focus on software development,
                programming and problem solving.
              </p>

            </div>

          </div>

          {/* 12th */}

          <div className="education-item">

            <div className="education-dot"></div>

            <div className="education-card">

              <div className="education-card-top">

                <span className="education-year">
                  Senior Secondary
                </span>

                <span className="education-status">
                  Completed
                </span>

              </div>

              <h3>
                Class XII
              </h3>

              <h4>
                Higher Secondary Education
              </h4>

              <p>
                Completed senior secondary education before starting
                my Bachelor's degree in Computer Science and Engineering.
              </p>

            </div>

          </div>

          {/* 10th */}

          <div className="education-item">

            <div className="education-dot"></div>

            <div className="education-card">

              <div className="education-card-top">

                <span className="education-year">
                  Secondary
                </span>

                <span className="education-status">
                  Completed
                </span>

              </div>

              <h3>
                Class X
              </h3>

              <h4>
                Secondary Education
              </h4>

              <p>
                Completed secondary education and developed an early
                interest in technology and computer science.
              </p>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default Education;