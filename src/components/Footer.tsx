import React from 'react';
import './Footer.css';

const Footer: React.FC = () => {
  return (
    <footer className="footer">
      <div className="container footer-container">
        <p>&copy; {new Date().getFullYear()} VIDEASTE. Tous droits réservés.</p>
      </div>
    </footer>
  );
};

export default Footer;
