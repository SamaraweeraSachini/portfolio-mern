import { useState, useEffect } from "react";
import { FaCode, FaRocket, FaUsers, FaAward, FaHeart, FaLightbulb } from "react-icons/fa";
import "./About.css";

export default function About() {
  const [counts, setCounts] = useState({
    projects: 0,
    technologies: 0,
    achievements: 0,
    contributions: 0
  });

  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const aboutSection = document.getElementById("about");
      if (aboutSection && !hasAnimated) {
        const rect = aboutSection.getBoundingClientRect();
        const isVisible = rect.top < window.innerHeight - 100;
        
        if (isVisible) {
          setHasAnimated(true);
          const targets = { projects: 7, technologies: 24, achievements: 4, contributions: 8 };
          const duration = 2000;
          const stepTime = 20;
          const steps = duration / stepTime;
          let step = 0;

          const interval = setInterval(() => {
            step++;
            setCounts({
              projects: Math.min(Math.ceil((step / steps) * targets.projects), targets.projects),
              technologies: Math.min(Math.ceil((step / steps) * targets.technologies), targets.technologies),
              achievements: Math.min(Math.ceil((step / steps) * targets.achievements), targets.achievements),
              contributions: Math.min(Math.ceil((step / steps) * targets.contributions), targets.contributions)
            });
            if (step >= steps) clearInterval(interval);
          }, stepTime);
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // Check on initial load
    
    return () => window.removeEventListener("scroll", handleScroll);
  }, [hasAnimated]);

  const qualities = [
    { icon: <FaLightbulb />, title: "Problem Solver", desc: "Love tackling complex challenges" },
    { icon: <FaUsers />, title: "Team Player", desc: "Collaborative and communicative" },
    { icon: <FaHeart />, title: "Passionate", desc: "Dedicated to clean, efficient code" },
    { icon: <FaRocket />, title: "Fast Learner", desc: "Quickly adapt to new technologies" }
  ];

  return (
    <section id="about" className="about section-padding">
      <div className="about-container">
        <h2 className="section-title">About Me</h2>
        
        {/* Stats Row - Horizontal */}
        <div className="stats-row">
          <div className="stat-card-horizontal">
            <div className="stat-icon"><FaCode /></div>
            <div className="stat-number">{counts.projects}+</div>
            <div className="stat-label">Projects Completed</div>
          </div>
          <div className="stat-card-horizontal">
            <div className="stat-icon"><FaRocket /></div>
            <div className="stat-number">{counts.technologies}+</div>
            <div className="stat-label">Technologies</div>
          </div>
          <div className="stat-card-horizontal">
            <div className="stat-icon"><FaAward /></div>
            <div className="stat-number">{counts.achievements}+</div>
            <div className="stat-label">Achievements</div>
          </div>
          <div className="stat-card-horizontal">
            <div className="stat-icon"><FaUsers /></div>
            <div className="stat-number">{counts.contributions}+</div>
            <div className="stat-label">Projects Contributed</div>
          </div>
        </div>

        {/* Bio Section */}
        <div className="about-bio-grid">
          <div className="bio-highlight">
            <span className="highlight-badge">✨ Who Am I?</span>
            <p>
              I'm a <strong>third-year IT undergraduate at SLIIT</strong> with a burning passion for 
              building software that makes a real difference. Currently maintaining a <strong>3.60+ CGPA</strong> 
              with consecutive <strong>Dean's List</strong> recognitions.
            </p>
          </div>

          <div className="bio-highlight">
            <span className="highlight-badge">💡 What Drives Me?</span>
            <p>
              I don't just build CRUD apps. I create systems with <strong>role-based access control</strong>, 
              <strong> real-time communication</strong>, and <strong>scalable microservices</strong>. 
              Whether it's a microloan platform for underserved communities or a telemedicine system, 
              I build with purpose.
            </p>
          </div>

          <div className="bio-highlight">
            <span className="highlight-badge">🚀 Beyond Code</span>
            <p>
              I lead teams, coordinate projects, and ensure deadlines are met. I'm currently seeking 
              <strong> internships and entry-level opportunities</strong> where I can contribute to 
              impactful products and grow as a software engineering professional.
            </p>
          </div>
        </div>

        {/* Qualities Grid */}
        <div className="qualities-grid">
          {qualities.map((q, idx) => (
            <div key={idx} className="quality-card">
              <div className="quality-icon">{q.icon}</div>
              <div className="quality-title">{q.title}</div>
              <div className="quality-desc">{q.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}