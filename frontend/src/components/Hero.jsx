import "./Hero.css";

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-container">
        <div className="hero-text">
          <p className="hero-greeting">
            <span className="greeting-line"></span>
            WELCOME TO MY PORTFOLIO
          </p>
          <h1 className="hero-name">
            Hi, I'm
            <span className="full-name">Sachini Samaraweera</span>
          </h1>
          <h2 className="hero-title">
            Aspiring Software Engineer & Full-Stack Developer
          </h2>
          <p className="hero-description">
            Third-year IT undergraduate at SLIIT with Dean's List recognition and hands-on experience 
            in building full-stack and real-time applications. <strong className="highlight-text"><h4>Curious developer who enjoys building things that actually help people.</h4></strong>
          </p>
          <div className="hero-buttons">
            <a href="/resume.pdf" target="_blank" rel="noreferrer" className="btn-primary">
              Download Resume
            </a>
            <a href="#contact" className="btn-secondary">
              Contact Me
            </a>
          </div>
        </div>
        <div className="hero-image-wrapper">
          <div className="hero-image">
            <img src="/assets/profile.jpg" alt="Sachini Samaraweera" />
            <div className="hero-image-glow"></div>
            <div className="hero-image-border"></div>
          </div>
          <div className="floating-shapes">
            <div className="shape shape-1"></div>
            <div className="shape shape-2"></div>
            <div className="shape shape-3"></div>
          </div>
        </div>
      </div>
    </section>
  );
}