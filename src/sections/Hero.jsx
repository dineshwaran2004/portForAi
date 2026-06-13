import '../styles/Hero.css';

export default function Hero() {
  return (
    <section id="home" className="hero-section">
      {/* Top Half: 3 Columns */}
      <div className="hero-top-grid">
        
        {/* Left Column: Text & Buttons */}
        <div className="hero-left">
          <div className="badge">AI CONTENT CREATOR & WEB DEVELOPER</div>
          <h1 className="hero-title">
            <span className="title-dark">Dinesh</span><br />
            <span className="title-blue">Waran</span>
          </h1>
          <h2 className="hero-cursive">Creativity. Technology. AI.</h2>
          <p className="hero-desc">
            I create AI Videos, Reels, Posters, Voiceovers, Web Projects and Digital Content that inspires and connects.
          </p>
          
          <div className="hero-actions">
           
          </div>
        </div>

        {/* Center Column: Profile Image */}
        <div className="hero-center">
          <div className="profile-image-container">
            <img src="/image.png" alt="Dinesh Waran" className="profile-img" />
            
            <div className="floating-badg">
              <div className="status-dot"></div>
              <div className="badg">
                
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: AI Tools Orbit */}
        <div className="hero-right">
          <div className="tools-header">
            <span className="tools-title">AI TOOLS I USE</span>
            <span className="sparkle">✨</span>
          </div>
          
          <div className="orbit-container">
            {/* Center Logo */}
            <div className="orbit-center">Ai⁺</div>
            
            {/* Orbiting Tools (Replaced text with Image Icons) */}
            <div className="tool-node node-1">
              <img src="/skills/chatgpt.png" alt="ChatGPT" className="tool-icon" title="ChatGPT" />
            </div>
            <div className="tool-node node-2">
              <img src="/skills/claud.jpg" alt="Claude" className="tool-icon" title="Claude" />
            </div>
            <div className="tool-node node-3">
              <img src="/skills/gemini.jpg" alt="Google AI" className="tool-icon" title="Google AI" />
            </div>
            <div className="tool-node node-4">
              <img src="/skills/notbooklm.png" alt="NotebookLM" className="tool-icon" title="NotebookLM" />
            </div>
            <div className="tool-node node-5">
              <img src="/skills/deepseek.png" alt="DeepSeek" className="tool-icon" title="DeepSeek" />
            </div>
            <div className="tool-node node-6">
              <img src="/skills/studio.png" alt="DALL·E" className="tool-icon" title="DALL·E" />
            </div>
            
            {/* Orbital rings */}
            <div className="ring ring-inner"></div>
            <div className="ring ring-outer"></div>
          </div>
        </div>
      </div>

      {/* Bottom Half: Services Bar */}
      <div className="hero-services-bar">
        <div className="service-item border-purple">
          <h4>🎬 AI Video Creation</h4>
          <p>AI story videos, reels, YouTube shorts & more.</p>
        </div>
        <div className="service-item border-pink">
          <h4>🎨 Poster Design</h4>
          <p>Creative posters, banners and social media designs.</p>
        </div>
      
      
        <div className="service-item border-blue">
          <h4>🔗 Social Media Content</h4>
          <p>Engaging content that grows your audience.</p>
        </div>
        <div className="service-item border-purple-light">
          <h4>✂️ Video Editing</h4>
          <p>Cinematic edits, transitions & color grading.</p>
        </div>
      </div>
    </section>
  );
}