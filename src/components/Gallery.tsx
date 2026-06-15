import React, { useState } from 'react';
import { Play } from 'lucide-react';
import './Gallery.css';

// Import des images locales
import valentinImg from '../assets/images/valentin.jpg';
import anniversaire1Img from '../assets/images/anniversaire1.avif';
import anniversaire2Img from '../assets/images/anniversaire2.avif';

interface Project {
  id: number;
  title: string;
  category: string;
  thumbnail: string;
  videoUrl: string;
}

const projects: Project[] = [
  {
    id: 1,
    title: "Saint Valentin",
    category: "Mode",
    thumbnail: valentinImg,
    videoUrl: "https://www.tiktok.com/embed/v2/7607169114607586581"
  },
  {
    id: 2,
    title: "Anniversaire",
    category: "Événement",
    thumbnail: anniversaire1Img,
    videoUrl: "https://player.vimeo.com/video/1201539615"
  },
  {
    id: 3,
    title: "Anniversaire (Partie 2)",
    category: "Événement",
    thumbnail: anniversaire2Img,
    videoUrl: "https://player.vimeo.com/video/1201506208"
  }
];

const Gallery: React.FC = () => {
  const [selectedVideo, setSelectedVideo] = useState<string | null>(null);

  return (
    <section id="portfolio" className="gallery">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Mes Réalisations</h2>
          <p className="section-subtitle">Une sélection de mes meilleurs projets vidéo.</p>
        </div>

        <div className="projects-grid">
          {projects.map((project) => (
            <div key={project.id} className="project-card" onClick={() => setSelectedVideo(project.videoUrl)}>
              <div className="project-thumbnail">
                <img src={project.thumbnail} alt={project.title} />
                <div className="project-overlay">
                  <Play size={48} className="play-icon" />
                </div>
              </div>
              <div className="project-info">
                <span className="project-category">{project.category}</span>
                <h3 className="project-title">{project.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>

      {selectedVideo && (
        <div className="lightbox" onClick={() => setSelectedVideo(null)}>
          <div className={`lightbox-content ${selectedVideo.includes('tiktok.com') ? 'vertical' : ''}`} onClick={(e) => e.stopPropagation()}>
            <iframe 
              src={selectedVideo} 
              title="Video Player"
              frameBorder="0" 
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
              allowFullScreen
            ></iframe>
            <button className="close-lightbox" onClick={() => setSelectedVideo(null)}>&times;</button>
          </div>
        </div>
      )}
    </section>
  );
};

export default Gallery;
