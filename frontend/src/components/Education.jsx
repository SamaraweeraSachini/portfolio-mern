import { useState } from "react";
import { FaGraduationCap, FaCertificate, FaMedal, FaAward, FaDownload, FaEye } from "react-icons/fa";
import "./Education.css";

const educationData = [
  {
    id: 1,
    type: "certificate",
    icon: <FaGraduationCap />,
    title: "BSc (Hons) in Information Technology",
    institution: "SLIIT - Sri Lanka Institute of Information Technology",
    period: "2022 - Present",
    grade: "CGPA: 3.60+",
    description: "Third Year Undergraduate with Dean's List recognition",
    achievements: ["Dean's List Y1.S1","Dean's List Y2.S2"],
    noImage: true
  },
  {
    id: 7,
    type: "certificate",
    icon: <FaAward />,
    title: "Dean's List Recognition - Year 2 Semester 2",
    institution: "SLIIT",
    period: "2025",
    grade: "GPA: 3.72",
    description: "Recognition for outstanding academic performance in Year 2 Semester 2 maintaining 3.72 GPA",
    noImage: true
  },
  {
    id: 5,
    type: "certificate",
    icon: <FaCertificate />,
    title: "Create a Virtual Private Cloud (VPC) Using AWS",
    institution: "Coursera",
    period: "2025",
    imageUrl: "/certificates/aws-vpc.jpg",
    description: "Hands-on project focused on designing and configuring a secure Virtual Private Cloud (VPC) in AWS. Gained practical experience in setting up subnets, routing, and network security to support scalable cloud-based applications."
  },
  {
    id: 4,
    type: "certificate",
    icon: <FaCertificate />,
    title: "AI / ML Engineer Stage 1",
    institution: "SLIIT",
    period: "2025",
    imageUrl: "/certificates/ai-ml.jpg",
    description: "Professional certification in Artificial Intelligence and Machine Learning"
  },
  {
    id: 2,
    type: "certificate",
    icon: <FaAward />,
    title: "Dean's List Certificate",
    institution: "SLIIT",
    period: "2023 - 2024",
    grade: "GPA: 3.86",
    imageUrl: "/certificates/deans-list.jpg",
    description: "Recognition for outstanding academic performance in Year 1 Semester 1 maintaining 3.86 GPA"
  },
  {
    id: 3,
    type: "certificate",
    icon: <FaMedal />,
    title: "Merit Scholarship",
    institution: "SLIIT",
    period: "2022",
    imageUrl: "/certificates/scholarship.jpg",
    description: "Scholarship awarded for exceptional 1st year academic performance"
  },
  {
    id: 6,
    type: "certificate",
    icon: <FaGraduationCap />,
    title: "G.C.E. Advanced Level",
    institution: "Viharamahadevi Balika Vidyalaya",
    period: "2022",
    grade: "Physics: S | Combined Maths: S | ICT: B",
    description: "Mathematics Stream",
    noImage: true
  }
];

export default function Education() {
  const [selectedCert, setSelectedCert] = useState(null);

  return (
    <section id="education" className="education section-padding">
      <div className="education-container">
        <h2 className="section-title">Education & Certifications</h2>
        
        <div className="timeline">
          <div className="timeline-line"></div>
          
          {educationData.map((item) => (
            <div key={item.id} className={`timeline-item ${item.type}`}>
              <div className="timeline-icon">
                {item.icon}
              </div>
              
              <div className="timeline-content">
                <div className="timeline-date">{item.period}</div>
                <h3>{item.title}</h3>
                <h4>{item.institution}</h4>
                
                {item.grade && <div className="timeline-grade">{item.grade}</div>}
                {item.description && <p>{item.description}</p>}
                
                {item.achievements && (
                  <div className="timeline-achievements">
                    {item.achievements.map((ach, idx) => (
                      <span key={idx} className="achievement-badge">
                        <FaAward /> {ach}
                      </span>
                    ))}
                  </div>
                )}
                
                {item.type === "certificate" && !item.noImage && (
                  <div className="certificate-preview">
                    <div 
                      className="certificate-thumbnail"
                      onClick={() => setSelectedCert(item)}
                    >
                      <img 
                        src={item.imageUrl || "/assets/cert-placeholder.jpg"} 
                        alt={item.title}
                        onError={(e) => {
                          e.target.src = `https://placehold.co/600x400/1a1a2e/c084fc?text=${encodeURIComponent(item.title)}`;
                        }}
                      />
                      <div className="certificate-overlay">
                        <FaEye />
                        <span>View Certificate</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Certificate Modal - View Only, No Download */}
      {selectedCert && (
        <div className="cert-modal" onClick={() => setSelectedCert(null)}>
          <div className="cert-modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="cert-modal-close" onClick={() => setSelectedCert(null)}>✕</button>
            <h3>{selectedCert.title}</h3>
            <p className="cert-modal-issuer">{selectedCert.institution} • {selectedCert.period}</p>
            <div className="cert-modal-image-container">
              <img 
                src={selectedCert.imageUrl} 
                alt={selectedCert.title}
                className="cert-modal-image"
                onError={(e) => {
                  e.target.src = `https://placehold.co/800x600/1a1a2e/c084fc?text=${encodeURIComponent(selectedCert.title)}`;
                }}
              />
            </div>
            <p className="cert-modal-description">{selectedCert.description}</p>
          </div>
        </div>
      )}
    </section>
  );
}