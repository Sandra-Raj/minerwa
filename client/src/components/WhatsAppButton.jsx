// src/components/WhatsAppButton.jsx
import React from 'react';
import { FaWhatsapp } from 'react-icons/fa';
import '../styles/WhatsAppButton.css';

function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/918851276578" // Replace with your number
      className="whatsapp-float"
      target="_blank"
      rel="noopener noreferrer"
    >
      <FaWhatsapp size={28} color="#fff" />
    </a>
  );
}

export default WhatsAppButton;
