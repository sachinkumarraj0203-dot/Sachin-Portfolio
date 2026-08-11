import "./Projects.css";

function Projects() {
  const projects = [
    {
      number: "01",
      title: "WebVerse",
      description:
        "A web development learning platform focused on HTML, CSS and JavaScript with structured lessons, roadmaps and interactive learning features.",
      technologies: ["React.js", "JavaScript", "HTML", "CSS"],
      github: "https://github.com/sachinraj00",
      live: "https://webverss01.netlify.app/",
    },

    {
      number: "02",
      title: "RajTex",
      description:
        "A responsive web project built with a clean user interface and modern frontend development practices.",
      technologies: ["HTML", "CSS", "JavaScript"],
      github: "https://github.com/sachinraj00",
      live: "https://rajtex.netlify.app/",
    },

    {
      number: "03",
      title: "Netflix Clone",
      description:
        "A Netflix-inspired responsive streaming interface featuring a modern layout and movie-focused user experience.",
      technologies: ["React.js", "CSS"],
      github: "https://github.com/sachinraj00",
      live: "https://vocal-fenglisu-aaa3de.netlify.app/",
    },
  ];

  return (
    <section className="projects" id="projects">
      <div className="projects-container">

        {/* Section Heading */}

        <div className="section-heading">
          <p>MY WORK</p>

          <h2>
            Featured <span>Projects</span>
          </h2>

          <div className="heading-line"></div>

          <p className="heading-description">
            Some of the projects I have built while learning and
            improving my web development skills.
          </p>
        </div>

        {/* Projects Grid */}

        <div className="projects-grid">

          {projects.map((project) => (
            <article
              className="project-card"
              key={project.number}
            >

              {/* Project Top */}

              <div className="project-top">

                <span className="project-number">
                  {project.number}
                </span>

                <div className="project-links">

                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${project.title} GitHub`}
                  >
                    GitHub ↗
                  </a>

                </div>

              </div>

              {/* Project Content */}

              <div className="project-content">

                <h3>
                  {project.title}
                </h3>

                <p>
                  {project.description}
                </p>

                {/* Technologies */}

                <div className="project-tech">

                  {project.technologies.map((technology) => (
                    <span key={technology}>
                      {technology}
                    </span>
                  ))}

                </div>

              </div>

              {/* Project Bottom */}

              <div className="project-bottom">

                <a
                  href={project.live}
                  className="project-view"
                  target="_blank"
                  rel="noreferrer"
                >
                  Live Demo →
                </a>

              </div>

            </article>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Projects;