import styles from './About.module.css';
import aboutImage from 'assets/images/AboutImg.jpg';

const AboutSection = () => {
  return (
    <section className={styles.aboutSection}>
      <div className={styles.left}>
        <h3>About ListLodgeLive</h3>
        <p>
          ListLodgeLive is the ultimate online destination for property seekers, sellers, and professionals in Africa.
          We connect you with the best real estate agents, developers, and homeowners in your preferred locations.
          We also create a vibrant ecosystem that fosters collaboration and innovation among all stakeholders in the real estate industry.
        </p>
      </div>

      <div className={styles.center}>
        <img src={aboutImage} alt="Living room" />
      </div>

      <div className={styles.right}>
        <div className={styles.stat}>
          <h4>500+</h4>
          <p>Total number of hostels available for rent</p>
        </div>
        <div className={styles.stat}>
          <h4>300+</h4>
          <p>Total number of hostels for shortlet</p>
        </div>
        <div className={styles.stat}>
          <h4>800+</h4>
          <p>Total number of apartments for rent</p>
        </div>
        <div className={styles.stat}>
          <h4>60+</h4>
          <p>Total number of verified agents</p>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
