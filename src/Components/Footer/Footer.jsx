import React from "react";
import { FaFacebookF, FaInstagram, FaTwitter, FaYoutube } from "react-icons/fa";
import styles from "./Footer.module.css";

const footerColumns = [
  ["Audio and Subtitles", "Media Center", "Privacy", "Contact Us"],
  ["Audio Description", "Investor Relations", "Legal Notices"],
  ["Help Center", "Jobs", "Cookie Preferences"],
  ["Gift Cards", "Terms of Use", "Corporate Information"],
];

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        {/* Social Media Icons */}
        <div className={styles.socialLinks}>
          <a href="#" aria-label="Facebook" className={styles.socialIcon}>
            <FaFacebookF />
          </a>

          <a href="#" aria-label="Instagram" className={styles.socialIcon}>
            <FaInstagram />
          </a>

          <a href="#" aria-label="Twitter" className={styles.socialIcon}>
            <FaTwitter />
          </a>

          <a href="#" aria-label="YouTube" className={styles.socialIcon}>
            <FaYoutube />
          </a>
        </div>

        {/* Footer Question */}
        <div className={styles.question}>
          Questions? Call <a href="tel:1-844-505-2993">1-844-505-2993</a>
        </div>

        {/* Footer Links */}
        <div className={styles.linksGrid}>
          {footerColumns.map((column, columnIndex) => (
            <ul key={columnIndex} className={styles.linkColumn}>
              {column.map((link) => (
                <li key={link}>
                  <a href="#">{link}</a>
                </li>
              ))}
            </ul>
          ))}
        </div>

        {/* Service Code */}
        <button className={styles.serviceCode}>Service Code</button>

        {/* Copyright */}
        <p className={styles.copyright}>
          © 2026 Netflix Clone. This is a demo project.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
