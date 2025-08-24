import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import ProductManager from '../components/ProductManager';
import ProjectManager from '../components/ProjectManager';
import CustomerMessages  from '../components/CustomerMessages';
import '../styles/AdminDashboard.css';

function AdminDashboard() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('products');

  // 🔐 Check if session is still valid
  useEffect(() => {
    axios.get('http://localhost:5000/api/admin/check-session', {
      withCredentials: true,
    }).catch(() => {
      navigate('/admin');
    });
  }, [navigate]);

  const handleLogout = async () => {
    try {
      const res = await axios.post('http://localhost:5000/api/admin/logout', {}, {
        withCredentials: true,
      });
      if (res.data.success) {
        navigate('/admin');
      }
    } catch (err) {
      console.error('Logout failed', err);
    }
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'products':
        return <ProductManager />;
      case 'projects':
        return <ProjectManager />;
      case 'contacts':
        return <CustomerMessages  />;
      default:
        return null;
    }
  };

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h2>Admin Dashboard</h2>
        <button className="logout-button" onClick={handleLogout}>Logout</button>
      </div>

      <div className="tab-buttons">
        <button
          className={`tab-btn ${activeTab === 'products' ? 'active' : ''}`}
          onClick={() => setActiveTab('products')}
        >
          Manage Products
        </button>
        <button
          className={`tab-btn ${activeTab === 'projects' ? 'active' : ''}`}
          onClick={() => setActiveTab('projects')}
        >
          Manage Projects
        </button>
        <button
          className={`tab-btn ${activeTab === 'contacts' ? 'active' : ''}`}
          onClick={() => setActiveTab('contacts')}
        >
          Customer Messages
        </button>
      </div>

      <div className="tab-content">
        {renderTabContent()}
      </div>
    </div>
  );
}

export default AdminDashboard;
