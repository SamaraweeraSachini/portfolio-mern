import { 
  FaJava, 
  FaJs, 
  FaReact, 
  FaNodeJs,
  FaLeaf,
  FaDatabase,
  FaDocker,
  FaGitAlt,
  FaCode,
  FaCloud,
  FaPlug,
  FaServer,
  FaBrain,
  FaProjectDiagram,
  FaShieldAlt,
  FaChartLine
} from "react-icons/fa";
import { 
  SiSpringboot, 
  SiPostgresql, 
  SiMongodb, 
  SiExpress, 
  SiTailwindcss,
  SiKubernetes,
  SiGithub,
  SiSocketdotio
} from "react-icons/si";
import { GiSkills } from "react-icons/gi";
import "./Skills.css";

const skillCategories = [
  {
    category: "Backend Development",
    icon: <FaServer />,
    skills: [
      { name: "Java", icon: <FaJava />, color: "#f89820", level: 85 },
      { name: "JavaScript", icon: <FaJs />, color: "#f7df1e", level: 90 },
      { name: "Spring Boot", icon: <SiSpringboot />, color: "#6db33f", level: 80 },
      { name: "Node.js", icon: <FaNodeJs />, color: "#339933", level: 85 },
      { name: "Express.js", icon: <SiExpress />, color: "#ffffff", level: 82 },
      { name: "REST APIs", icon: <FaCode />, color: "#e879f9", level: 90 },
      { name: "Microservices", icon: <FaProjectDiagram />, color: "#c084fc", level: 78 },
    ]
  },
  {
    category: "Frontend & Databases",
    icon: <FaDatabase />,
    skills: [
      { name: "React.js", icon: <FaReact />, color: "#61dafb", level: 88 },
      { name: "MongoDB", icon: <SiMongodb />, color: "#47a248", level: 82 },
      { name: "PostgreSQL", icon: <SiPostgresql />, color: "#336791", level: 78 },
      { name: "Tailwind CSS", icon: <SiTailwindcss />, color: "#06b6d4", level: 85 },
    ]
  },
  {
    category: "Tools & Others",
    icon: <FaCloud />,
    skills: [
      { name: "Docker", icon: <FaDocker />, color: "#2496ed", level: 75 },
      { name: "Kubernetes", icon: <SiKubernetes />, color: "#326ce5", level: 70 },
      { name: "Git", icon: <FaGitAlt />, color: "#f05032", level: 85 },
      { name: "GitHub", icon: <SiGithub />, color: "#ffffff", level: 85 },
      { name: "WebSocket", icon: <FaPlug />, color: "#c084fc", level: 75 },
      { name: "Socket.IO", icon: <SiSocketdotio />, color: "#010101", level: 72 },
    ]
  },
  {
    category: "Core Computer Science",
    icon: <FaBrain />,
    skills: [
      { name: "Data Structures", icon: <GiSkills />, color: "#4caf50", level: 85 },
      { name: "Algorithms", icon: <FaChartLine />, color: "#ff9800", level: 80 },
      { name: "OOP", icon: <FaProjectDiagram />, color: "#2196f3", level: 88 },
      { name: "System Design", icon: <FaShieldAlt />, color: "#9c27b0", level: 75 },
      { name: "DBMS", icon: <FaDatabase />, color: "#00bcd4", level: 82 },
      { name: "Problem Solving", icon: <FaBrain />, color: "#e91e63", level: 85 },
    ]
  }
];

export default function Skills() {
  return (
    <section id="skills" className="skills section-padding">
      <div className="skills-container">
        <h2 className="section-title">Technical Skills</h2>
        <div className="skills-categories">
          {skillCategories.map((category, idx) => (
            <div key={idx} className="skill-category">
              <div className="category-header">
                <span className="category-icon">{category.icon}</span>
                <h3>{category.category}</h3>
              </div>
              <div className="skills-grid">
                {category.skills.map((skill) => (
                  <div key={skill.name} className="skill-card">
                    <div className="skill-icon" style={{ color: skill.color }}>
                      {skill.icon}
                    </div>
                    <div className="skill-info">
                      <div className="skill-name">{skill.name}</div>
                      <div className="skill-bar-container">
                        <div 
                          className="skill-bar-fill" 
                          style={{ 
                            width: `${skill.level}%`,
                            background: `linear-gradient(90deg, ${skill.color}, #c084fc)`
                          }}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}