import React from 'react';
import {
  FaFacebook,
  FaInstagram,
  FaTwitter,
  FaYoutube,
  FaRegQuestionCircle,
} from 'react-icons/fa';
import styles from './Footer.module.scss';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.socialLinks}>
        <a
          href="https://facebook.com"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Facebook"
        >
          <FaFacebook />
        </a>
        <a
          href="https://instagram.com"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Instagram"
        >
          <FaInstagram />
        </a>
        <a
          href="https://twitter.com"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Twitter"
        >
          <FaTwitter />
        </a>
        <a
          href="https://youtube.com"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="YouTube"
        >
          <FaYoutube />
        </a>
      </div>

      <div className={styles.footerLinks}>
        <div className={styles.linkColumn}>
          <a href="/">Audio Description</a>
          <a href="/">Investor Relations</a>
          <a href="/">Legal Notices</a>
        </div>
        <div className={styles.linkColumn}>
          <a href="/">Help Center</a>
          <a href="/">Jobs</a>
          <a href="/">Cookie Preferences</a>
        </div>
        <div className={styles.linkColumn}>
          <a href="/">Gift Cards</a>
          <a href="/">Terms of Use</a>
          <a href="/">Corporate Information</a>
        </div>
        <div className={styles.linkColumn}>
          <a href="/">Media Center</a>
          <a href="/">Privacy</a>
          <a href="/">Contact Us</a>
        </div>
      </div>

      <div className={styles.serviceCode}>
        <button className={styles.codeButton}>
          <FaRegQuestionCircle />
          Service Code
        </button>
      </div>

      <div className={styles.copyright}>
        <p>© {currentYear} Netflix Clone. This is a demo project for educational purposes.</p>
        <p>
          Data provided by{' '}
          <a
            href="https://www.themoviedb.org/"
            target="_blank"
            rel="noopener noreferrer"
          >
            The Movie Database (TMDB)
          </a>
        </p>
      </div>
    </footer>
  );
};

export default Footer;