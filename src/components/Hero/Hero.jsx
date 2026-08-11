import "./Hero.css";

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-container">

        {/* ================= HERO CONTENT ================= */}

        <div className="hero-content">

          <p className="hero-greeting">
            Hello, I'm
          </p>

          <h1>
            Sachin <span>Kumar</span>
          </h1>

          <h2>
            Full Stack <span>MERN</span> Developer
          </h2>

          <p className="hero-description">
            B.Tech Computer Science and Engineering student and aspiring
            Full Stack MERN Developer with hands-on experience in React.js,
            Node.js, Express.js and MongoDB. I enjoy building responsive,
            user-friendly web applications and solving real-world problems.
          </p>

          {/* ================= BUTTONS ================= */}

          <div className="hero-buttons">

            <a
              href="#projects"
              className="btn primary-btn"
            >
              View Projects
            </a>

            <a
              href="/SachinKumarResume.pdf"
              className="btn secondary-btn"
              target="_blank"
              rel="noreferrer"
            >
              Download Resume
            </a>

          </div>

          {/* ================= SOCIAL LINKS ================= */}

          <div className="hero-socials">

            <a
              href="https://github.com/sachinraj00"
              target="_blank"
              rel="noreferrer"
              className="social-link"
            >
              GitHub ↗
            </a>

            <a
              href="https://www.linkedin.com/in/sachin-kumar-a243a0310"
              target="_blank"
              rel="noreferrer"
              className="social-link"
            >
              LinkedIn ↗
            </a>

            <a
              href="mailto:Sachinraj7402@gmail.com"
              className="social-link"
            >
              Email ↗
            </a>

          </div>

        </div>

        {/* ================= PROFILE IMAGE ================= */}

        <div className="hero-image">

          {/* Floating Technology Badges */}

          <div className="tech-badge badge-react">
            React.js
          </div>

          <div className="tech-badge badge-js">
            JavaScript
          </div>

          <div className="tech-badge badge-node">
            Node.js
          </div>

          <div className="tech-badge badge-mongo">
            MongoDB
          </div>

          {/* Profile Circle */}

          <div className="profile-circle">

            <div className="profile-inner">

              <img
                src="/profile.png"
                alt="Sachin Kumar"
                className="profile-image"
              />

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default Hero;