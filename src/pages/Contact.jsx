import React from 'react';
import { Mail, MapPin, Phone } from 'lucide-react';
import './Contact.css';

const Contact = () => {
  return (
    <div className="contact page-container fade-in">
      <div className="container contact-container">
        <div className="contact-info fade-in" style={{animationDelay: '0.1s'}}>
          <h1 className="page-title">Get in touch.</h1>
          <p className="page-subtitle">
            Whether you are looking to buy, sell, or simply explore the possibilities, our team is here to assist you with unparalleled expertise.
          </p>
          
          <div className="contact-details">
            <div className="detail-item">
              <MapPin className="detail-icon" />
              <div>
                <strong>Global Headquarters</strong>
                <p>1 Infinite Loop<br />Cupertino, CA 95014</p>
              </div>
            </div>
            <div className="detail-item">
              <Phone className="detail-icon" />
              <div>
                <strong>Phone</strong>
                <p>1-800-MY-AURA</p>
              </div>
            </div>
            <div className="detail-item">
              <Mail className="detail-icon" />
              <div>
                <strong>Email</strong>
                <p>hello@auraestates.com</p>
              </div>
            </div>
          </div>
        </div>

        <div className="contact-form-wrapper fade-in" style={{animationDelay: '0.3s'}}>
          <form className="contact-form glass">
            <div className="form-group">
              <label htmlFor="name">Full Name</label>
              <input type="text" id="name" placeholder="Jane Doe" required />
            </div>
            
            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input type="email" id="email" placeholder="jane@example.com" required />
            </div>
            
            <div className="form-group">
              <label htmlFor="inquiry">Inquiry Type</label>
              <select id="inquiry">
                <option>Buying</option>
                <option>Selling</option>
                <option>General Question</option>
              </select>
            </div>
            
            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea id="message" rows="5" placeholder="How can we help you?" required></textarea>
            </div>
            
            <button type="button" className="btn-primary form-submit">Send Message</button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
