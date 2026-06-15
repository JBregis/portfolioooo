import React from 'react';
import { Mail, Phone, Camera, Music } from 'lucide-react';
import './Contact.css';

const Contact: React.FC = () => {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const name = formData.get('name');
    const email = formData.get('email');
    const message = formData.get('message');
    
    const mailtoLink = `mailto:regisatacolodjou13@gmail.com?subject=Nouveau message de ${name} (${email})&body=${encodeURIComponent(message as string)}`;
    window.location.href = mailtoLink;
  };

  return (
    <section id="contact" className="contact">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Travaillons Ensemble</h2>
          <p className="section-subtitle">Prêt à donner vie à votre prochain projet ?</p>
        </div>

        <div className="contact-grid">
          <div className="contact-info">
            <div className="info-item">
              <Mail className="info-icon" />
              <div>
                <h3>Email</h3>
                <p><a href="mailto:regisatacolodjou13@gmail.com">regisatacolodjou13@gmail.com</a></p>
              </div>
            </div>
            <div className="info-item">
              <Phone className="info-icon" />
              <div>
                <h3>Téléphone</h3>
                <p><a href="tel:+2290163061310">+229 01 63 06 13 10</a></p>
              </div>
            </div>
            <div className="social-links">
              <a href="https://www.instagram.com/regis_babe_13?igsh=MTRoanZ0MXFyZWtlNQ%3D%3D&utm_source=qr" target="_blank" rel="noopener noreferrer" title="Instagram">
                <Camera />
              </a>
              <a href="https://www.tiktok.com/@jbabee13" target="_blank" rel="noopener noreferrer" title="TikTok">
                <Music />
              </a>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <input type="text" name="name" placeholder="Nom complet" required />
            </div>
            <div className="form-group">
              <input type="email" name="email" placeholder="Email" required />
            </div>
            <div className="form-group">
              <textarea name="message" placeholder="Votre message" rows={5} required></textarea>
            </div>
            <button type="submit" className="btn btn-primary">Envoyer le message</button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
