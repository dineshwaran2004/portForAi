import '../styles/FeaturedProject.css';

export default function FeaturedProject() {
  return (
    <section className="featured-wrapper">
      <div className="featured-card">
        {/* Section Heading */}
        <h2 className="featured-label">Featured Project</h2>
        
        <div className="featured-content-grid">
          {/* Left: Project Image */}
          <div className="featured-image-container">
            {/* Replace with your actual laptop mockup image path */}
            <img 
              src="/website/image.png" 
              alt="Smart Event Management System interface on a laptop" 
              className="featured-image"
            />
          </div>

          {/* Right: Project Details */}
          <div className="featured-details">
            <div className="featured-title-row">
              <h3 className="featured-title">Smart Event Management System</h3>
              <span className="featured-badge">College Project</span>
            </div>
            
            <p className="featured-description">
              A complete web-based solution for event booking, venue management, catering, photography, decoration and customer interaction.
            </p>

            {/* Two-column features list */}
            <ul className="featured-list">
              <li>
                <CheckIcon /> Event Booking
              </li>
              <li>
                <CheckIcon /> Customer Management
              </li>
              <li>
                <CheckIcon /> Venue Selection
              </li>
              <li>
                <CheckIcon /> Responsive Design
              </li>
              <li>
                <CheckIcon /> Catering Management
              </li>
              <li>
                <CheckIcon /> Easy to Use
              </li>
            </ul>

            {/* Updated Live Demo Button to act as a link */}
            <a 
              href="https://dineshwaran2004.github.io/CMS-_CLG-PROJECT/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="demo-btn"
              style={{ display: 'inline-flex', alignItems: 'center', textDecoration: 'none' }} // Added inline-flex to keep icon aligned if css doesn't already handle it for 'a' tags
            >
              Live Demo
              <ExternalLinkIcon />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

// Inline SVG components for crisp, dependency-free icons
function CheckIcon() {
  return (
    <svg className="check-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
    </svg>
  );
}

function ExternalLinkIcon() {
  return (
    <svg className="link-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6v6M10 14L21 3" />
    </svg>
  );
}