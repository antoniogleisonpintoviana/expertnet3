import React from 'react';
import '../styles/ServiceCard.css';

const ServiceCard = ({ service, quantity, onQuantityChange }) => {
  return (
    <div className="service-card">
      <h3>{service.name}</h3>
      <p className="price">R$ {service.price.toFixed(2)} cada</p>
      <input
        type="number"
        id={service.id}
        placeholder={service.placeholder}
        min="0"
        value={quantity}
        onChange={(e) => onQuantityChange(service.id, e.target.value)}
        className="service-input"
      />
    </div>
  );
};

export default ServiceCard;