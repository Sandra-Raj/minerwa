import React from 'react';
import Map from '../components/Map';
import '../styles/Home.css'; // Add this

function Home() {
  return (
    <div className="home-container">
      <div className="home-hero">
        <div className="hero-left">
          <h1>Aluminium and Glass Elegance</h1>
        </div>
        <div className="hero-right">
          <p>
            Welcome to Minerwa Aluminium & Glass LLC, your premier destination for top-quality glass and aluminium accessories. Explore our range today.
          </p>
        </div>
      </div>

      <div className="home-map">
        <Map />
      </div>
    </div>
  );
}

export default Home;
