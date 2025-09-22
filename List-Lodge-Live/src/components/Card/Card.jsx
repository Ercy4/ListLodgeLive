import hearticon from 'assets/images/heart-icon.svg';
import bedicon from 'assets/images/bedimg.svg'; 
import styles from './Card.module.css';

function Card({ image, title, address, price, bedrooms }) {
  return (
    <div className={styles.card}>
      <div className={styles.imageContainer}>
        <img src={image} alt="House" />
        <button className={styles.favoriteBtn}>
          <img src={hearticon} alt="Favorite" />
        </button>
      </div>
      <div className={styles.cardDetails}>
        <h2>{title}</h2>
        <p className={styles.address}>{address}</p>
        <span>₦ {price}</span>
        <div>
          <img src={bedicon} alt="Bed" className={styles.icon} />
          <span>{bedrooms} Bedrooms</span>
        </div>
      </div>
    </div>
  );
}

export default Card;