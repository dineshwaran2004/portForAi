import React, { useState } from 'react';
import '../styles/Projects.css';

// Sample data - Replace 'src' with your actual image/video paths
const portfolioData = [
  // 5 Pictures (Images)
  { id: 1, title: '', category: 'Posters', type: 'image', src: '/posterwork/Shop Ad.png' },
  { id: 2, title: '', category: 'Posters', type: 'image', src: '/public/posterwork/Shop Ad2.png' },
  { id: 3, title: '', category: 'Posters', type: 'image', src: '/posterwork/Samsung Galaxy F16 5G (Vibing Blue, 128 GB) (8 GB RAM)_20260414_085124_0000.png' },
  { id: 4, title: '', category: 'Posters', type: 'image', src: '/posterwork/Vavipalayam , Tirupur_20260414_084910_0000.png' },
  { id: 5, title: '', category: 'Posters', type: 'image', src: '/posterwork/இந்தியன்.pdf_20260414_084957_0000_page-0001.jpg' },

  // 2 Edited Videos
  { id: 6, title: '', category: 'Edits', type: 'video', src: '/videowork/HOSPITAL REEL.mp4' },
  { id: 7, title: '', category: 'Edits', type: 'video', src: '/videowork/WhatsApp Video 2026-06-13 at 3.31.07 PM.mp4' },

  // 7 AI Videos
  { id: 8, title: '', category: 'AI Videos', type: 'video', src: '/aivideowork/1.mp4' },
  { id: 9, title: '', category: 'AI Videos', type: 'video', src: '/aivideowork/2.mp4' },
  { id: 10, title: '', category: 'AI Videos', type: 'video', src: '/aivideowork/3.mp4' },
  { id: 11, title: '', category: 'AI Videos', type: 'video', src: '/aivideowork/4.mp4' },
  { id: 12, title: '', category: 'AI Videos', type: 'video', src: '/aivideowork/5.mp4' },
  { id: 13, title: '', category: 'AI Videos', type: 'video', src: '/aivideowork/6.mp4' },
  { id: 14, title: '', category: 'AI Videos', type: 'video', src: '/aivideowork/7.mp4' }
];
// Note: "Thumbnails" is removed from this list as requested
const filters = ['All', 'Posters', 'AI Videos', 'Edits'];

export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [lightbox, setLightbox] = useState({ isOpen: false, item: null });

  // Filter the items based on the selected category
  const filteredItems = activeFilter === 'All' 
    ? portfolioData 
    : portfolioData.filter(item => item.category === activeFilter);

  // Open Lightbox
  const openLightbox = (item) => {
    setLightbox({ isOpen: true, item });
  };

  // Close Lightbox
  const closeLightbox = () => {
    setLightbox({ isOpen: false, item: null });
  };

  return (
    <section id="projects" className="portfolio-section">
      <div className="portfolio-container">
        
        {/* Header & Filters */}
        <div className="portfolio-header">
          <div className="title-wrapper">
            <h2 className="portfolio-title">MY WORKS</h2>
            <div className="title-underline"></div>
          </div>
          
          <div className="filter-buttons">
            {filters.map((filter) => (
              <button 
                key={filter}
                className={`filter-btn ${activeFilter === filter ? 'active' : ''}`}
                onClick={() => setActiveFilter(filter)}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        {/* Portfolio Grid */}
        <div className="portfolio-grid">
          {filteredItems.map((item) => (
            <div 
              key={item.id} 
              className="portfolio-card"
              onClick={() => openLightbox(item)}
            >
              {/* If it's a video, you might want to show a thumbnail image here instead of auto-playing. For now, showing the video as a cover. */}
              {item.type === 'video' ? (
                <video src={item.src} className="portfolio-media" muted loop />
              ) : (
                <img src={item.src} alt={item.title} className="portfolio-media" />
              )}
              
              <div className="card-overlay">
                <h3 className="card-title">{item.title}</h3>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Lightbox Modal */}
      {lightbox.isOpen && lightbox.item && (
        <div className="lightbox-overlay" onClick={closeLightbox}>
          <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
            <button className="lightbox-close" onClick={closeLightbox}>&times;</button>
            
            {lightbox.item.type === 'video' ? (
              <video 
                src={lightbox.item.src} 
                controls 
                autoPlay 
                className="lightbox-media" 
              />
            ) : (
              <img 
                src={lightbox.item.src} 
                alt={lightbox.item.title} 
                className="lightbox-media" 
              />
            )}
          </div>
        </div>
      )}
    </section>
  );
}
