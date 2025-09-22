import styles from './NavBar.module.css';
import logo from 'assets/images/Logo.svg';

const NavBar = () => {
  return (
    <nav className={styles.navBar}>
      
      <div className={styles.logo}>
        <img src={logo} alt="ListLodgeLive Logo" />
      </div>

     
      <div className={styles.navGroup}>
        <ul className={styles.navList}>
          <li><a href="#">Rent</a></li>
          <li><a href="#">Shortlist</a></li>
          <li><a href="#">Agents</a></li>
          <li><a href="#">Post Property</a></li>
          <li><a href="#">Login</a></li>
          <li>
            <a href="#" className={styles.signupButton}>Sign up</a>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default NavBar;


