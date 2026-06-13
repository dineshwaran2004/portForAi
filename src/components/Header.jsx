import '../styles/Header.css'

export default function Header() {
  return (
    <header className="header">
      <div className="header-container">
        
        {/* Logo Section */}
        <div className="logo">
          <span className="logo-d">D</span>
          <span className="logo-w">W.</span>
        </div>

        {/* Navigation Links */}
        <nav className="nav-menu">
          <ul className="nav-list">
            <li className="nav-item active"><a href="#home">Home</a></li>
            <li className="nav-item"><a href="#projects">Projects</a></li>
            <li className="nav-item"><a href="#skills">Skills</a></li>
            <li className="nav-item"><a href="#certifications">Certifications</a></li>
          </ul>
        </nav>

        {/* Call to Action Button */}
        <div className="header-cta">
        </div>

      </div>
    </header>
  )
}
