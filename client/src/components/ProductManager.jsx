import React, { useEffect, useState } from 'react';
import axios from 'axios';
import 'bootstrap-icons/font/bootstrap-icons.css';
import '../styles/AdminDashboard.css';
import ProductModal from './ProductModal.jsx';

function ProductManager() {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [productImages, setProductImages] = useState([]);
  const [products, setProducts] = useState([]);

  useEffect(() => {
    if (selectedProduct) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  }, [selectedProduct]);

  useEffect(() => {
    axios.get('http://localhost:5000/api/admin/products', { withCredentials: true })
      .then(res => {
        // Group by product id
        const uniqueProductsMap = new Map();
        res.data.forEach(product => {
          if (!uniqueProductsMap.has(product.id)) {
            uniqueProductsMap.set(product.id, product);
          }
        });
        const uniqueProducts = Array.from(uniqueProductsMap.values());
        setProducts(uniqueProducts);
      })
      .catch(err => console.error("Failed to fetch products", err));
  }, []);



  const handleEdit = (product) => {
    console.log("Edit", product);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        await axios.delete(`http://localhost:5000/api/admin/products/${id}`, {
          withCredentials: true,
        });
        setProducts(products.filter(p => p.id !== id));
      } catch (err) {
        console.error('Delete failed:', err);
        alert('Could not delete product.');
      }
    }
  };

  const handleView = async (id) => {
    try {
      const res = await axios.get(`http://localhost:5000/api/admin/products/${id}`, { withCredentials: true });
      const imgRes = await axios.get(`http://localhost:5000/api/product/images/${id}`);
      setSelectedProduct(res.data);
      setProductImages(imgRes.data);
    } catch (err) {
      console.error('Error viewing product:', err);
    }
  };

  return (
    <>
      <div className="product-manager">
        <h3>Manage Products</h3>
        <table className="product-table">
          <thead>
            <tr>
              <th>Product</th>
              <th>Category</th>
              <th>Price (AED)</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p.id}>
                <td>{p.name}</td>
                <td>{p.category}</td>
                <td>{p.price}</td>
                <td>
                  <button className="action-btn edit" onClick={() => handleEdit(p.id)}>
                    <i className="bi bi-pencil-square"></i>
                  </button>
                  <button className="action-btn delete" onClick={() => handleDelete(p.id)}>
                    <i className="bi bi-trash"></i>
                  </button>
                  <button className="action-btn view" onClick={() => handleView(p.id)}>
                    <i className="bi bi-eye"></i>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {selectedProduct && (
          <ProductModal
          product={selectedProduct}
          images={productImages}
          onClose={() => setSelectedProduct(null)}
        />
        )}
      </>
  );
}

export default ProductManager;
