import React from 'react';
import { MapPin, Bed, Bath, Square } from 'lucide-react';
import './PropertyCard.css';

const PropertyCard = ({ image, title, price, location, beds, baths, sqft }) => {
  return (
    <div className="property-card fade-in">
      <div className="card-image-wrapper">
        <img src={image} alt={title} className="card-image" />
      </div>
      <div className="card-content">
        <h3 className="card-title">{title}</h3>
        <p className="card-price">{price}</p>
        <p className="card-location">
          <MapPin size={14} /> {location}
        </p>
        <div className="card-features">
          <div className="feature"><Bed size={16} /> <span>{beds}</span></div>
          <div className="feature"><Bath size={16} /> <span>{baths}</span></div>
          <div className="feature"><Square size={16} /> <span>{sqft}</span></div>
        </div>
      </div>
    </div>
  );
};

export default PropertyCard;
