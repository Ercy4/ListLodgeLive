import { useState } from 'react';
import styles from './SearchBar.module.css';
import searchIcon from 'assets/images/search.svg';

const locations = [
  "Small Gate",
  "Second Gate",
  "Lick Sensation",
  "Ogidan",
  "Sasha",
  "Shogbo",
  "Suzzy",
  "Akade",
  "Sele"
];

const homeTypes = [
  "For Rent",
  "For Shortlet"
];

const priceRanges = [
  "100k-200k",
  "300k-400k",
  "400k-500k",
  "600k-700k",
  "700k-800k",
  "800k-900k",
  "900k-1.0m",
  "1.0m-1.5m"
];

const SearchBar = () => {
  const [location, setLocation] = useState('');
  const [homeType, setHomeType] = useState('');
  const [price, setPrice] = useState('');

  const handleSearch = () => {
    console.log({ location, homeType, price });
  };

  return (
    <div className={styles.searchBar}>
      <div className={styles.inputGroup}>
        <label htmlFor="location">Location</label>
        <select
          id="location"
          value={location}
          onChange={e => setLocation(e.target.value)}
        >
          <option value="">Select Location</option>
          {locations.map(loc => (
            <option key={loc} value={loc}>{loc}</option>
          ))}
        </select>
      </div>
      <div className={styles.inputGroup}>
        <label htmlFor="homeType">Home Type</label>
        <select
          id="homeType"
          value={homeType}
          onChange={e => setHomeType(e.target.value)}
        >
          <option value="">Select Home Type</option>
          {homeTypes.map(type => (
            <option key={type} value={type}>{type}</option>
          ))}
        </select>
      </div>
     <div className={styles.inputGroup}>
  <label htmlFor="price">Price</label>
  <select
    id="price"
    value={price}
    onChange={e => setPrice(e.target.value)}
  >
    <option value="">Select Price Range</option>
    {priceRanges.map(range => (
      <option key={range} value={range}>{range}</option>
    ))}
  </select>
</div>
      <button className={styles.searchBtn} onClick={handleSearch}>
        <img src={searchIcon} alt="Search" className={styles.searchIcon} />
        <span>Search</span>
      </button>
    </div>
  );
};

export default SearchBar;