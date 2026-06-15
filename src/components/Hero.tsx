import React, { useState } from 'react';
import { Play } from 'lucide-react';
import './Hero.css';

const Hero: React.FC = () => {
  const [showVideo, setShowVideo] = useState(false);
  const showreelUrl = "https://player.vimeo.com/video/22439234?autoplay=1&badge=0&autopause=0&player_id=0&app_id=58479"; // Vidéo cinématographique Vimeo stable

  return (
    <section id="home" className="hero">
      <div className="hero-overlay"></div>
      <div className="container hero-container">
        <div className="hero-content">
          <h2 className="hero-subtitle">Vidéaste Professionnel</h2>
          <h1 className="hero-title">Capturer l'essence de chaque instant</h1>
          <p className="hero-description">
            Passionné et spécialisé dans la réalisation de contenus publicitaires, événementiels, institutionnels, etc. Je transforme vos visions en expériences visuelles inoubliables.
          </p>
          <div className="hero-btns">
            <a href="#portfolio" className="btn btn-primary">Voir mes travaux</a>
            <button onClick={() => setShowVideo(true)} className="btn btn-outline">
              <Play size={18} fill="currentColor" /> Showreel 2024
            </button>
          </div>
        </div>
      </div>

      {showVideo && (
        <div className="lightbox" onClick={() => setShowVideo(false)}>
          <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
            <iframe 
              src={showreelUrl} 
              title="Showreel 2024"
              frameBorder="0" 
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
              allowFullScreen
            ></iframe>
            <button className="close-lightbox" onClick={() => setShowVideo(false)}>&times;</button>
          </div>
        </div>
      )}
    </section>
  );
};

export default Hero;
