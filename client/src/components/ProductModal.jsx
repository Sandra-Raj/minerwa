import React, { Component } from 'react';
import ReactDOM from 'react-dom';
import '../styles/ProductModal.css';
import { Carousel } from 'react-responsive-carousel';
import { useEffect, useState } from 'react';

import { motion, AnimatePresence } from "framer-motion";
import "react-responsive-carousel/lib/styles/carousel.min.css";

function ProductModal({ product, images, onClose }) {
  
  if (!product) return null;

  return (
    <motion.div
      className="product-modal-overlay"
      onClick={onClose}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.div
        className="product-modal-content"
        onClick={(e) => e.stopPropagation()}
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.8 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
      >
        <button className="close-button" onClick={onClose}>&times;</button>
        <h2>{product.name}</h2>
        <Carousel showThumbs={false}
          showStatus={false}
          showIndicators={true}
          infiniteLoop
          renderArrowPrev={(onClickHandler, hasPrev) =>
            hasPrev && (
              <button className="carousel-arrow left" onClick={onClickHandler}>
                &#10094;
              </button>
            )
          }
          renderArrowNext={(onClickHandler, hasNext) =>
            hasNext && (
              <button className="carousel-arrow right" onClick={onClickHandler}>
                &#10095;
              </button>
            )
          }
          >
          {images.map((img, i) => (
            <div key={i} style={{ maxHeight: '60vh', overflow: 'hidden' }}>
              <img
                src={`http://localhost:5000/images/${img}`}
                alt={`Image ${i}`}
                style={{ width: '100%', objectFit: 'contain', maxHeight: '60vh' }}
              />
            </div>
          ))}
        </Carousel>
        <p className="description">{product.description || "No description yet."}</p>
      </motion.div>
    </motion.div>
  );
}

export default ProductModal;
