import React from 'react';
import './About.css';
import profilePhoto from '../assets/images/TOFF.jpeg';

const About: React.FC = () => {
  return (
    <section id="about" className="about">
      <div className="container about-container">
        <div className="about-image">
          <img src={profilePhoto} alt="Vidéaste professionnel" />
        </div>
        <div className="about-content">
          <h2 className="section-title">À Propos</h2>
          <p className="about-text">
            Passionné par l'image depuis plus de 10 ans, je mets mon expertise au service de vos projets. 
            Mon approche est simple : raconter une histoire authentique à travers des images cinématographiques.
          </p>
          <div className="skills">
            <div className="skill-item">
              <h3>Réalisation</h3>
              <p>Conception et direction artistique de vos films.</p>
            </div>
            <div className="skill-item">
              <h3>Montage & Colorimétrie</h3>
              <p>Post-production haut de gamme pour un rendu unique.</p>
            </div>
            <div className="skill-item">
              <h3>Prise de vue Caméra pro</h3>
              <p>Équipement professionnel pour une qualité d'image cinématographique.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
