import Card from '../Card/Card';
import styles from './Listings.module.css';
import Apartment1 from 'assets/images/Apartment1.jpg';
import Apartment2 from 'assets/images/Apartment2.jpg';
import Apartment3 from 'assets/images/Apartment3.jpg';
import Apartment4 from 'assets/images/Apartment4.jpg';
import Apartment5 from 'assets/images/Apartment5.jpg';
import Apartment6 from 'assets/images/Apartment6.jpg';


const listingsData = [
  {
    id: 1,
    image: Apartment1,
    title: '1 Room self contain small gate area...',
    address: 'Oke Baale Rd, Oshogbo',
    price: '5,000',
    bedrooms: 4,
  },
  {
    id: 2,
    image: Apartment2,
    title: '2 Bedroom apartment in central area',
    address: 'Kingston Ave, Oshogbo',
    price: '8,000',
    bedrooms: 2,
  },
  {
    id: 3,
    image: Apartment3,
    title: '3 Bedroom flat with parking',
    address: 'New Road, Oshogbo',
    price: '10,000',
    bedrooms: 3,
  },
  {
    id: 4,
    image: Apartment4,
    title: '3 Bedroom flat with parking',
    address: 'New Road, Oshogbo',
    price: ' 10,000',
    bedrooms: 3,
  },
  {
    id: 5,
    image: Apartment5,
    title: '3 Bedroom flat with parking',
    address: 'New Road, Oshogbo',
    price: ' 10,000',
    bedrooms: 3,
  },
  {
    id: 6,
    image: Apartment6,
    title: '3 Bedroom flat with parking',
    address: 'New Road, Oshogbo',
    price: '10,000',
    bedrooms: 3,
  },
];

const Listings = () => {
  return (
    <div className={styles.listingsContainer}>
      {listingsData.map((listing) => (
        <Card
          key={listing.id}
          image={listing.image}
          title={listing.title}
          address={listing.address}
          price={listing.price}
          bedrooms={listing.bedrooms}
        />
      ))}
    </div>
  );
};

export default Listings;

