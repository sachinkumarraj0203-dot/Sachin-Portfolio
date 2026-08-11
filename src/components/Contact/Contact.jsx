import "./Contact.css";

function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="contact-container">

        {/* Section Heading */}
        <div className="section-heading">
          <p>GET IN TOUCH</p>

          <h2>
            Let's <span>Connect</span>
          </h2>

          <div className="heading-line"></div>

          <p className="heading-description">
            Have a project, opportunity or just want to say hello?
            Feel free to get in touch with me.
          </p>
        </div>

        {/* Contact Content */}
        <div className="contact-content">

          {/* Contact Information */}
          <div className="contact-info">

            <h3>
              Let's work <span>together.</span>
            </h3>

            <p>
              I am always open to discussing new opportunities,
              interesting projects and ideas related to software
              development.
            </p>

            <div className="contact-details">

              {/* Email */}
              <a
                href="mailto:Sachinraj7402@gmail.com"
                className="contact-detail"
              >
                <span className="contact-icon">
                  ✉
                </span>

                <div>
                  <span className="contact-label">
                    Email
                  </span>

                  <strong>
                    Sachinraj7402@gmail.com
                  </strong>
                </div>
              </a>

              {/* Location */}
              <div className="contact-detail">
                <span className="contact-icon">
                  📍
                </span>

                <div>
                  <span className="contact-label">
                    Location
                  </span>

                  <strong>
                    Lakhimpur Kheri, Uttar Pradesh
                  </strong>
                </div>
              </div>

            </div>

            {/* Social Links */}
            <div className="contact-socials">

              <a
                href="https://github.com/sachinraj00"
                target="_blank"
                rel="noreferrer"
              >
                GitHub ↗
              </a>

              <a
                href="https://www.linkedin.com/in/sachin-kumar-a243a0310/"
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn ↗
              </a>

            </div>

          </div>

          {/* Contact Form */}
          <form
            className="contact-form"
            action="https://formspree.io/f/xnpadvql"
            method="POST"
          >

            {/* Name */}
            <div className="form-group">

              <label htmlFor="name">
                Your Name
              </label>

              <input
                type="text"
                id="name"
                name="name"
                placeholder="Enter your name"
                required
              />

            </div>

            {/* Email */}
            <div className="form-group">

              <label htmlFor="email">
                Your Email
              </label>

              <input
                type="email"
                id="email"
                name="email"
                placeholder="Enter your email"
                required
              />

            </div>

            {/* Subject */}
            <div className="form-group">

              <label htmlFor="subject">
                Subject
              </label>

              <input
                type="text"
                id="subject"
                name="subject"
                placeholder="Enter subject"
              />

            </div>

            {/* Message */}
            <div className="form-group">

              <label htmlFor="message">
                Message
              </label>

              <textarea
                id="message"
                name="message"
                rows="5"
                placeholder="Write your message..."
                required
              ></textarea>

            </div>

            {/* Submit */}
            <button
              type="submit"
              className="contact-submit"
            >
              Send Message →
            </button>

          </form>

        </div>

      </div>
    </section>
  );
}

export default Contact;
