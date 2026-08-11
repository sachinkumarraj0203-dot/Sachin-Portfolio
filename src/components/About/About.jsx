import "./About.css";

function About() {
  return (
    <section className="about" id="about">
      <div className="about-container">

        {/* Section Heading */}
        <div className="section-heading">
          <p>ABOUT ME</p>

          <h2>
            Get to <span>Know Me</span>
          </h2>

          <div className="heading-line"></div>

          <p className="heading-description">
            A little about my background, technical journey and
            passion for software development.
          </p>
        </div>

        {/* About Content */}
        <div className="about-content">

          {/* About Text */}
          <div className="about-text">

            <h3>
              Aspiring <span>Full Stack MERN Developer</span>
            </h3>

            <p>
              I am a Computer Science and Engineering student with a
              strong interest in full-stack web development. I enjoy
              creating responsive, user-friendly and practical web
              applications.
            </p>

            <p>
              My technical journey includes working with React.js,
              JavaScript, HTML, CSS, Node.js, Express.js and MongoDB.
              I also have knowledge of Java, Data Structures and
              Algorithms, OOPs, DBMS and Operating Systems.
            </p>

            <p>
              I am continuously improving my problem-solving skills
              through coding practice and building real-world projects.
              My goal is to start my career as a software developer
              and contribute to meaningful technology projects.
            </p>

            {/* Buttons */}
            <div className="about-buttons">

              <a
                href="#contact"
                className="about-btn about-primary-btn"
              >
                Let's Connect ↗
              </a>

              <a
                href="#projects"
                className="about-btn about-secondary-btn"
              >
                View My Work
              </a>

            </div>

          </div>

          {/* About Details */}
          <div className="about-details">

            {/* Education */}
            <div className="about-detail-card">

              <span className="detail-icon">
                🎓
              </span>

              <div>
                <span className="detail-label">
                  Education
                </span>

                <h4>
                  B.Tech — Computer Science & Engineering
                </h4>
              </div>

            </div>

            {/* Specialization */}
            <div className="about-detail-card">

              <span className="detail-icon">
                💻
              </span>

              <div>
                <span className="detail-label">
                  Specialization
                </span>

                <h4>
                  Full Stack MERN Development
                </h4>
              </div>

            </div>

            {/* Career Goal */}
            <div className="about-detail-card">

              <span className="detail-icon">
                🚀
              </span>

              <div>
                <span className="detail-label">
                  Career Goal
                </span>

                <h4>
                  Software Developer
                </h4>
              </div>

            </div>

            {/* Location */}
            <div className="about-detail-card">

              <span className="detail-icon">
                📍
              </span>

              <div>
                <span className="detail-label">
                  Location
                </span>

                <h4>
                  Lakhimpur Kheri, Uttar Pradesh
                </h4>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default About;