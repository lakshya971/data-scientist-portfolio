import "./styles/Certification.css";

interface Certificate {
  id: number;
  title: string;
  issuer: string;
  filePath: string;
  imagePath: string;
}

const certificates: Certificate[] = [
  {
    id: 1,
    title: "Computer Vision 101",
    issuer: "Infosys Springboard",
    filePath: "/computer-vision-101.pdf",
    imagePath: "/certificate_placeholder_images/Screenshot 2026-04-04 230943.png",
  },
  {
    id: 2,
    title: "Deloitte Internship",
    issuer: "Deloitte",
    filePath: "/deloitte.pdf",
    imagePath: "/certificate_placeholder_images/Screenshot 2026-04-04 231049.png",
  },
  {
    id: 3,
    title: "Generative AI",
    issuer: "Infosys Springboard",
    filePath: "/GEN - AI.pdf",
    imagePath: "/certificate_placeholder_images/Screenshot 2026-04-04 231110.png",
  },
  {
    id: 4,
    title: "Introduction to AI",
    issuer: "Infosys Springboard",
    filePath: "/intro to AI.pdf",
    imagePath: "/certificate_placeholder_images/Screenshot 2026-04-04 231128.png",
  },
  {
    id: 5,
    title: "Intro to Deep Learning",
    issuer: "Infosys Springboard",
    filePath: "/intro to Deep Learning.pdf",
    imagePath: "/certificate_placeholder_images/Screenshot 2026-04-04 231151.png",
  },
  {
    id: 6,
    title: "Introduction to Data Science",
    issuer: "Infosys Springboard",
    filePath: "/intro to DS.pdf",
    imagePath: "/certificate_placeholder_images/Screenshot 2026-04-04 231215.png",
  },
  {
    id: 7,
    title: "Introduction to RPA",
    issuer: "Infosys Springboard",
    filePath: "/intro to RPA.pdf",
    imagePath: "/certificate_placeholder_images/Screenshot 2026-04-04 231232.png",
  },
  {
    id: 8,
    title: "Introduction to NLP",
    issuer: "Infosys Springboard",
    filePath: "/inttro to NLP.pdf",
    imagePath: "/certificate_placeholder_images/Screenshot 2026-04-04 231246.png",
  },
  {
    id: 9,
    title: "Prompt Engineering",
    issuer: "Infosys Springboard",
    filePath: "/Prompt Engg.pdf",
    imagePath: "/certificate_placeholder_images/Screenshot 2026-04-04 231349.png",
  },
  {
    id: 10,
    title: "Data Science Internship",
    issuer: "SRDT",
    filePath: "/srdt_summer_internship.pdf",
    imagePath: "/certificate_placeholder_images/Screenshot 2026-04-04 231418.png",
  },
  {
    id: 11,
    title: "Data Science",
    issuer: "Code With Harry",
    filePath: "/The_Ultimate_Job_Ready_Data_Science_Course_Certificate.pdf",
    imagePath: "/certificate_placeholder_images/Screenshot 2026-04-04 231437.png",
  },
  {
    id: 12,
    title: "Python",
    issuer: "L&T EduTech",
    filePath: "/Python Programming and Web Development.pdf",
    imagePath: "/certificate_placeholder_images/Screenshot 2026-04-04 231404.png",
  },
  {
    id: 13,
    title: "Machine Learning",
    issuer: "L&T EduTech",
    filePath: "/Machine Learning Fundamentals.pdf",
    imagePath: "/certificate_placeholder_images/Screenshot 2026-04-04 231304.png",
  },
  {
    id: 14,
    title: "Work Management System",
    issuer: "Nirvotech",
    filePath: "/NVT-WMS-RE-INT-A-2025-006.pdf",
    imagePath: "/certificate_placeholder_images/Screenshot 2026-04-04 232811.png",
  }

];

const Certification = () => {
  const handleCardClick = (cert: Certificate) => {
    // Open PDF in new tab
    window.open(cert.filePath, "_blank");
  };

  return (
    <div className="certification-section section-container">
      <div className="certification-container">
        <h2>
          Certifications <span>&</span>
          <br /> Achievements
        </h2>

        <div className="certification-grid">
          {certificates.map((cert) => (
            <div
              key={cert.id}
              className="certification-card"
              onClick={() => handleCardClick(cert)}
            >
              <div className="cert-image-wrapper">
                <img 
                  src={cert.imagePath} 
                  alt={cert.title}
                  className="cert-image"
                />
              </div>
              <div className="cert-info">
                <h4>{cert.title}</h4>
                <p>{cert.issuer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Certification;
