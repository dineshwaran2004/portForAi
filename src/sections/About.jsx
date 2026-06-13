import '../styles/About.css'

export default function About() {
  return (
    <section id="about" className="about">
      <div className="container">
        <h2 className="section-title">About Me</h2>
        <div className="about-content">
          <div className="about-text">
            <p>
              I'm a passionate developer with 3+ years of experience in building web applications.
              I love solving complex problems and creating user-friendly solutions.
            </p>
            <p>
              My journey in tech started with a curiosity about how things work, and it has evolved
              into a commitment to writing clean, efficient, and maintainable code.
            </p>
            <p>
              When I'm not coding, you can find me contributing to open-source projects or 
              learning new technologies.
            </p>
          </div>
          <div className="about-highlights">
            <div className="highlight">
              <h3>3+</h3>
              <p>Years of Experience</p>
            </div>
            <div className="highlight">
              <h3>25+</h3>
              <p>Projects Completed</p>
            </div>
            <div className="highlight">
              <h3>10+</h3>
              <p>Happy Clients</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
