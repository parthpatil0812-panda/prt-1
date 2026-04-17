import { FiGithub, FiInstagram, FiLinkedin } from 'react-icons/fi';

const Footer = ({ social }) => {
  return (
    <footer className="section footer-section">
      <div className="card footer-card">
        <p className="small-text footer-title">Connect with me</p>
        <div className="footer-links">
          <a href={social.linkedin} target="_blank" rel="noreferrer" className="button footer-button" aria-label="LinkedIn">
            <FiLinkedin size={18} />
            LinkedIn
          </a>
          <a href={social.github} target="_blank" rel="noreferrer" className="button footer-button" aria-label="GitHub">
            <FiGithub size={18} />
            GitHub
          </a>
          <a href={social.instagram} target="_blank" rel="noreferrer" className="button footer-button" aria-label="Instagram">
            <FiInstagram size={18} />
            Instagram
          </a>
        </div>
        <p className="small-text footer-note">© {new Date().getFullYear()} Parth Patil. Built with React, Node.js and MongoDB.</p>
      </div>
    </footer>
  );
};

export default Footer;
