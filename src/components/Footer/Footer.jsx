import "./Footer.css";

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">

        {/* Footer Top */}

        <div className="footer-top">

          <div className="footer-brand">
            <a href="#home" className="footer-logo">
              Sachin<span>.</span>
            </a>

            <p>
              Aspiring Full Stack MERN Developer passionate about
              building modern and user-friendly web applications.
            </p>
          </div>

          {/* Footer Navigation */}

          <div className="footer-links">
            <h3>Quick Links</h3>

            <a href="#about">About</a>
            <a href="#skills">Skills</a>
            <a href="#projects">Projects</a>
            <a href="#education">Education</a>
            <a href="#experience">Experience</a>
            <a href="#contact">Contact</a>
          </div>

          {/* Social */}

          <div className="footer-social">
            <h3>Connect</h3>

            <a
              href="https://github.com/sachinraj00"
              target="_blank"
              rel="noreferrer"
            >
              GitHub ↗
            </a>

            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn ↗
            </a>

            <a href="mailto:your-email@gmail.com">
              Email ↗
            </a>
          </div>

        </div>

        {/* Footer Bottom */}

        <div className="footer-bottom">

          <p>
            © {currentYear} Sachin Kumar. All rights reserved.
          </p>

          <p>
            Built with <span>React.js</span> & CSS
          </p>

        </div>

      </div>
    </footer>
  );
}

export default Footer;