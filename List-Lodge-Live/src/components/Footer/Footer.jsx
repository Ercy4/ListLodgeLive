import styles from './Footer.module.css';
import { FaWhatsapp, FaInstagram, FaTwitter, FaPaperPlane } from 'react-icons/fa';
import logo from 'assets/images/Logo.svg';

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerContent}>

        {/* Left Column */}
        <div className={styles.leftColumn}>
          <div className={styles.logo}>
            <img src={logo} alt="ListLodgeLive Logo" />
          </div>

          <div className={styles.socialIcons}>
            <FaWhatsapp />
            <FaInstagram />
            <FaTwitter />
          </div>

          <p className={styles.address}>
            Oshogbo: Oke Bale Street, Area, Osogbo 210001. Osun State.
          </p>

          <div className={styles.linksGroup}>
            <a href="#">For Rent</a>
            <a href="#">For Shortlet</a>
            <a href="#">Popular Agents</a>
          </div>
        </div>

        {/* Right Column */}
        <div className={styles.rightColumn}>
          <div className={styles.newsletter}>
            <h3>Subscribe to our newsletter</h3>
            <p>
              Stay updated with all the happening in the real estate space in Nigeria
            </p>
            <div className={styles.subscription}>
              <input type="email" placeholder="Your email address" />
              <button><FaPaperPlane /></button>
            </div>
          </div>

          <div className={styles.footerNav}>
            <a href="#">About us</a>
            <a href="#">Contact us</a>
            <a href="#">FAQs</a>
            <a href="#">Privacy Policy</a>
            <a href="#">Terms Of Use</a>
            <a href="#">Disclaimer</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
