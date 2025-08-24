import React, { useEffect, useState } from 'react';
import axios from 'axios';
import ProductModal from '../components/ProductModal.jsx';
import '../styles/ProductGrid.css';

function Glass() {
  const [products, setProducts] = useState([]);
  const [modalProduct, setModalProduct] = useState(null);
  const [modalImages, setModalImages] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:5000/api/glass')
      .then(res => setProducts(res.data))
      .catch(err => console.log(err));
  }, []);

  const handleCardClick = (product) => {
    axios.get(`http://localhost:5000/api/product/images/${product.id}`)
      .then(res => {
        setModalProduct(product);
        setModalImages(res.data);
      })
      .catch(err => console.log(err));
  };

  return (
    <>
      <div className="product-grid">
        {products.map((p, idx) => (
          <div key={idx} onClick={() => handleCardClick(p)}>
            <div className="product-card"
            style={{
              animationDelay: `${idx * 0.1}s`,
              animationFillMode: 'forwards', // Important to hold the animation state
            }}>
              <img
                src={`http://localhost:5000/images/${p.image_url || 'default-image.jpg'}`}
                alt={p.name}
                className="product-image"
              />
              <div className="product-name">{p.name}</div>
            </div>
          </div>
        ))}
      </div>
      {modalProduct && (
        <ProductModal
          product={modalProduct}
          images={modalImages}
          onClose={() => setModalProduct(null)}
        />
      )}
    </>
  );
}

export default Glass;
