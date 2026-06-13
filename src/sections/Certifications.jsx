import '../styles/Certifications.css';

// Certification Data 
const certData = [
  {
    id: 1,
    title: "Jio AI Course",
    logoPath: "/certfication/jio.png", 
    bgClass: "bg-jio",
    link: "https://jiopc.embibe.com/verify/credential/MmpwOGpht4H5" 
  },
  {
    id: 2,
    title: "Canva Course",
    // Kept your logo path as-is, assuming SimpleLEarn.png is also in this folder
    logoPath: "/certfication/SimpleLEarn.png", 
    bgClass: "bg-canva", 
    // UPDATED: Points exactly to the certfication folder shown in your screenshot!
    link: "/certfication/canva.png" 
  }
];

export default function Certifications() {
  return (
    <section id="certifications" className="cert-section">
      <div className="cert-container">
        
        {/* Bordered Title */}
        <div className="cert-title-wrapper">
          <h2 className="cert-title">CERTIFICATIONS</h2>
        </div>

        {/* Certification Cards */}
        <div className="cert-grid">
          {certData.map((cert) => (
            <div className="cert-card" key={cert.id}>
              
              {/* Top Banner Area */}
              <div className={`cert-banner ${cert.bgClass}`}>
                <img src={cert.logoPath} alt={`${cert.title} logo`} className="cert-logo" />
              </div>

              {/* Bottom Content Area */}
              <div className="cert-content">
                <h3 className="cert-course-title">{cert.title}</h3>
                <a href={cert.link} target="_blank" rel="noopener noreferrer" className="cert-btn">
                  View Certificate
                </a>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}