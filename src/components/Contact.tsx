import { MdArrowOutward, MdCopyright } from "react-icons/md";
import "./styles/Contact.css";

const Contact = () => {
  return (
    <div className="contact-section section-container" id="contact">
      <div className="contact-container">
        <h3>Contact</h3>
        <div className="contact-flex">
          <div className="contact-box">
            <h4>Connect</h4>
            <p>
              <a
                href="https://www.linkedin.com/in/lakshya-asthana/"
                target="_blank"
                rel="noreferrer"
                data-cursor="disable"
              >
                LinkedIn — Lakshya_Asthana
              </a>
            </p>
            <h4>Education</h4>
            <p>
              SRMCEM (B.Tech), Shri Ramswaroop Memorial College of Engineering and
              Management, Lucknow — 2023–2027
            </p>
            <p>
              PCM (Science) — Lucknow PUblic School, Lucknow — 
              2020–2022
            </p>
          </div>
          <div className="contact-box">
            <h4>Social</h4>
            <a
              href="https://github.com/lakshya971"
              target="_blank"
              rel="noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              GitHub<MdArrowOutward />
            </a>
            <a
              href="https://www.linkedin.com/in/lakshya-asthana/"
              target="_blank"
              rel="noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              LinkedIn<MdArrowOutward />
            </a>
            <a
              href="https://www.kaggle.com/lakshyaasthana/"
              target="_blank"
              rel="noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              Kaggle<MdArrowOutward />
            </a>
            <a
              href="https://www.instagram.com/lakshyaaasthanaa/"
              target="_blank"
              rel="noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              Instagram<MdArrowOutward />
            </a>
          </div>
          <div className="contact-box"
          >
            <h2>
              Designed and Developed <br /> by <span>Lakshya Asthana</span>
            </h2>
            <h5>
                <MdCopyright /> 2026
            </h5>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
