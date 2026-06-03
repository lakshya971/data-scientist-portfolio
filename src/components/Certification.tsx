import { useRef, useEffect } from "react";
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

const firstRow = certificates.slice(0, Math.ceil(certificates.length / 2));
const secondRow = certificates.slice(Math.ceil(certificates.length / 2));

function CertCard({ cert }: { cert: Certificate }) {
  const handleCardClick = () => {
    window.open(cert.filePath, "_blank");
  };

  return (
    <div className="cert-marquee-card" onClick={handleCardClick}>
      <div className="cert-marquee-image-wrapper">
        <img src={cert.imagePath} alt={cert.title} className="cert-marquee-image" />
      </div>
      <div className="cert-marquee-info">
        <h4>{cert.title}</h4>
        <p>{cert.issuer}</p>
      </div>
    </div>
  );
}

function MarqueeRow({ items, reverse = false, duration = "40s" }: { items: Certificate[], reverse?: boolean, duration?: string }) {
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let scrollTimeout: NodeJS.Timeout;
    let lastScrollY = window.scrollY;
    let currentPlaybackRate = 1;
    let targetPlaybackRate = 1;
    let animationFrameId: number;

    const updateAnimation = () => {
      currentPlaybackRate += (targetPlaybackRate - currentPlaybackRate) * 0.1;
      
      if (trackRef.current) {
        const animations = trackRef.current.getAnimations();
        if (animations.length > 0) {
          animations[0].playbackRate = currentPlaybackRate;
        }
      }

      if (Math.abs(currentPlaybackRate - 1) > 0.01 || targetPlaybackRate > 1) {
        animationFrameId = requestAnimationFrame(updateAnimation);
      } else {
        currentPlaybackRate = 1;
        if (trackRef.current) {
          const anims = trackRef.current.getAnimations();
          if (anims.length > 0) anims[0].playbackRate = 1;
        }
      }
    };

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const dy = Math.abs(currentScrollY - lastScrollY);
      lastScrollY = currentScrollY;

      targetPlaybackRate = 1 + dy * 0.15;
      if (targetPlaybackRate > 5) targetPlaybackRate = 5;

      cancelAnimationFrame(animationFrameId);
      animationFrameId = requestAnimationFrame(updateAnimation);

      clearTimeout(scrollTimeout);
      scrollTimeout = setTimeout(() => {
        targetPlaybackRate = 1;
        cancelAnimationFrame(animationFrameId);
        animationFrameId = requestAnimationFrame(updateAnimation);
      }, 50);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      clearTimeout(scrollTimeout);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="cert-marquee-row-container" style={{ "--duration": duration } as React.CSSProperties}>
      <div ref={trackRef} className={`cert-marquee-track ${reverse ? "reverse" : ""}`}>
        {/* Duplicate items to create a seamless infinite loop */}
        {items.map((cert) => <CertCard key={`a-${cert.id}`} cert={cert} />)}
        {items.map((cert) => <CertCard key={`b-${cert.id}`} cert={cert} />)}
      </div>
    </div>
  );
}

const Certification = () => {
  return (
    <div className="certification-section section-container">
      <h2>
        Certifications <span>&</span>
        <br /> Achievements
      </h2>

      <div className="cert-marquee-wrapper">
        <MarqueeRow items={firstRow} duration="80s" />
        <MarqueeRow items={secondRow} reverse duration="80s" />

        <div className="cert-fade-left"></div>
        <div className="cert-fade-right"></div>
      </div>
    </div>
  );
};

export default Certification;
