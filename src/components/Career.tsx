import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>

          {/* CURRENT WORKING JOBS */}

          {/* <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Co-Founder</h4>
                <h5>CallHQ.ai</h5>
              </div>
              <h3>NOW</h3>
            </div>
            <p>
              Building CallHQ.ai, a voice AI platform for
              automating customer calls, support, and conversions.
            </p>
          </div> */}

           <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Full-Stack Developer</h4>
                <h5>Nirvotech | Lucknow,UP</h5>
              </div>
              <h3>2025-26</h3>
            </div>
            <p>
              <u><b>Full-Stack Developer Intern (2025 – 26):</b></u><br/>
              Developed and maintained full-stack web applications using modern
              technologies including JavaScript, React, Node.js, and MySQL;
              implemented responsive UI components and optimized backend APIs for 
              performance and scalability; worked on data-driven features and integrations 
              to support real-world business use cases; 
              collaborated with cross-functional teams to deliver high-quality, 
              production-ready solutions; contributed to debugging, testing, and deployment 
              processes to ensure smooth application functionality.
            </p>
          </div>

          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Data Scientist Intern</h4>
                <h5>SRDT | Lucknow,UP</h5>
              </div>
              <h3>Sept-25</h3>
            </div>
            <p>
              Worked on data preprocessing, exploratory data analysis, and machine learning 
              model development; built a laptop price prediction model using Python 
              on Google Colab; applied tools such as Pandas, NumPy, and Matplotlib; 
              performed data cleaning and feature engineering.
            </p>
          </div>

         
          
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Data Scientist & Analytics Intern</h4>
                <h5>Tamizhan Skills | Remote</h5>
              </div>
              <h3>June-July 2025</h3>
            </div>
            <p>
              Performed data cleaning, exploratory data analysis, and visualization using Python; 
              worked on real-world datasets to derive actionable insights; utilized tools 
              including Pandas, NumPy, and Matplotlib; improved 
              data-driven problem-solving and analytical skills.
            </p>
          </div> 

        </div>
      </div>
    </div>
  );
};

export default Career;
