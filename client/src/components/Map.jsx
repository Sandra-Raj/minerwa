import React from 'react';
import '../styles/Map.css';

function Map() {
  return (
    <section className="locations-section">
      <h2 className="section-title">Our Locations</h2>

      <div className="locations-grid">
        {/* Sharjah */}
        <div className="location-box">
          <iframe
            title="Sharjah Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3606.89427450683!2d55.41955511078323!3d25.307755977546645!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f5eb9cd4d394b%3A0x432772f69d075706!2sMinerwa%20Aluminium%26Glass%20LLC!5e0!3m2!1sen!2sin!4v1752744902777!5m2!1sen!2sin"
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
          <div className="location-info">
            <h3>Sharjah</h3>
            <p><strong>Address:</strong> Maleha St - Industrial Area 10 - Industrial Area - Sharjah - United Arab Emirates</p>
            <p><strong>Phone:</strong> +971 6 535 4740</p>
          </div>
        </div>

        {/* Dubai */}
        <div className="location-box">
          <iframe
            title="Dubai Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3612.6847770645995!2d55.23281381077647!3d25.112529777672908!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f23fd3a0d86ef%3A0xde010c27896fd65f!2sMinerwa%20Aluminium%26Glass%20LLC!5e0!3m2!1sen!2sin!4v1752758608425!5m2!1sen!2sin"
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
          <div className="location-info">
            <h3>Dubai</h3>
            <p><strong>Address:</strong> Warehouse No.10 - Al Quoz - Dubai - United Arab Emirates</p>
            <p><strong>Phone:</strong> +971 4 338 6955</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Map;
