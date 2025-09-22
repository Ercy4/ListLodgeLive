import React, { useState } from 'react';

import Navbar from 'components/NavBar/NavBar';
import SearchBar from 'components/SearchBar/SearchBar';
import Listings from 'components/Listings/Listings';
import AboutSection from 'components/AboutSection/About';
import Footer from 'components/Footer/Footer';


import styles from './Home.module.css';


import keyIcon from 'assets/images/key.svg';
import Whyimg from 'assets/images/whyimg.jpg';
import bannerImage from 'assets/images/Banner3.jpg';  


const Home = () => {
  const [activeTab, setActiveTab] = useState('rent'); 
  return (
    <div>
      {/* Header Section */}
      <header className={styles.header}>
        <Navbar />
        
        {/* Hero Text */}
        <div className={styles.heroText}>
          <h1>
            Search, compare, and find <br />
            your <span className={styles.highlight}>home away from home.</span>
          </h1>
        </div>

        {/* Search Bar */}
        <div className={styles.searchBarWrapper}>
          <SearchBar />
        </div>
      </header>

      {/*Banner Image Section*/}
      <section className={styles.backgroundSection}>
        <img src={bannerImage} alt="" className={styles.bannerImage} />
      </section>

      {/* Featured Listings Section */}
      <section className={styles.featuredPropertiesWrapper}>
        
        {/* Listings Header and Tabs */}
        <div className={styles.listingHeader}>
          <div>
            <p style={{ fontSize: '0.9rem', fontWeight: '600' }}>ListLodgeLive Picks</p>
            <h2>Featured Properties</h2>
          </div>

          {/* Tab Buttons */}
          <div className={styles.tabButtons}>
            <button
              className={activeTab === 'rent' ? styles.active : ''}
              onClick={() => setActiveTab('rent')}
            >
              Rent
            </button>
            <button
              className={activeTab === 'shortlet' ? styles.active : ''}
              onClick={() => setActiveTab('shortlet')}
            >
              Short let
            </button>
            <button
              className={activeTab === 'agent' ? styles.active : ''}
              onClick={() => setActiveTab('agent')}
            >
              Agent
            </button>
          </div>
        </div>

        {/* Listings Component */}
        <Listings activeTab={activeTab} />
      </section>

      {/* Why Us Section */}
      <section className={styles.whySection}>
        <div className={styles.leftContent}>
          
          {/* Heading */}
          <p className={styles.subheading}>Why ListLodgeLive?</p>
          <h2>Why finding a home here makes all the difference</h2>

          {/* Feature Cards */}
          <div className={styles.featureCards}>
            <div className={styles.featureCard}>
              <img src={keyIcon} alt="Key Icon" />
              <div>
                <h3>Options In A Snap</h3>
                <p>Browse hostels instantly with quick and easy search tools.</p>
              </div>
            </div>

            <div className={styles.featureCard}>
              <img src={keyIcon} alt="Key Icon" />
              <div>
                <h3>Verified Agents</h3>
                <p>Work only with verified trusted agents for a secure and reliable experience.</p>
              </div>
            </div>

            <div className={styles.featureCard}>
              <img src={keyIcon} alt="Key Icon" />
              <div>
                <h3>Ever Growing Inventory</h3>
                <p>New listings are added constantly so you never run out of options.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side Image */}
        <div className={styles.rightImage}>
          <img src={Whyimg} alt="Why choose us visual" />
        </div>
      </section>
      <AboutSection />
      <Footer />
    </div>
  );
};

export default Home;
