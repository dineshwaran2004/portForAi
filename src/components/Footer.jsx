import "../styles/Footer.css";

import {
  FaInstagram,
  FaGoogleDrive,
  FaEnvelope,
  FaProjectDiagram,
  FaPaperPlane,
  FaPhoneAlt,
  FaMapMarkerAlt,
} from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="footer">

      <div className="contact-title">
        <button className="contact-btn">CONTACT</button>
      </div>

      <div className="footer-container">

        {/* LEFT SIDE */}
        <div className="footer-left">

          <h1>
            Let's work
            <br />
            <span>together.</span>
          </h1>

          <p>
            Open to new opportunities, freelance projects,
            collaborations and creative work.
          </p>

          <a href="mailto:dineshwaran2004@gmail.com" className="contact-card contact-card-link">
            <FaEnvelope />
            <div>
              <small>EMAIL</small>
              <h4>dineshwaran2004@gmail.com</h4>
            </div>
          </a>

          <div className="contact-card">
            <FaPhoneAlt />
            <div>
              <small>PHONE</small>
              <h4>+91 8778177125</h4>
            </div>
          </div>

          <div className="contact-card">
            <FaMapMarkerAlt />
            <div>
              <small>LOCATION</small>
              <h4>Tiruppur, Tamil Nadu</h4>
            </div>
          </div>

        </div>

        {/* RIGHT SIDE */}
        <div className="footer-right">

          <h3>EXPLORE MORE</h3>

          <div className="social-grid">

            <a
              href="https://www.instagram.com/contentframestudio05/"
              target="_blank"
              rel="noreferrer"
              className="social-card"
            >
              <FaInstagram />
              <div>
                <small>PORTFOLIO</small>
                <h4>Instagram</h4>
              </div>
            </a>

            <a
              href="https://drive.google.com/drive/folders/1NWjOT2r-gqJ_0QUtDtqBsx3NU7TGIeCU"
              target="_blank"
              rel="noreferrer"
              className="social-card"
            >
              <FaGoogleDrive />
              <div>
                <small>WORKS</small>
                <h4>Google Drive</h4>
              </div>
            </a>

            <a
              href="https://dineshwaran2004.github.io/CMS-_CLG-PROJECT/"
              target="_blank"
              rel="noreferrer"
              className="social-card"
            >
              <FaProjectDiagram />
              <div>
                <small>COLLEGE PROJECT</small>
                <h4>Event System</h4>
              </div>
            </a>

              <a
                href="mailto:dineshwaran2004@gmail.com"
                className="social-card"
              >
                <FaEnvelope />
                <div>
                  <small>CONTACT</small>
                  <h4>Email</h4>
              </div>
            </a>

          </div>


        </div>

      </div>
    </footer>
  );
}