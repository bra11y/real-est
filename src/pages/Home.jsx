import React from 'react';
import { ArrowRight, Search } from 'lucide-react';
import PropertyCard from '../components/PropertyCard';
import './Home.css';

const Home = () => {
  const featuredProperties = [
    {
      id: 1,
      image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=800',
      title: 'Modern Glass Villa',
      price: '$4,250,000',
      location: 'Beverly Hills, CA',
      beds: 5,
      baths: 6,
      sqft: '6,200',
    },
    {
      id: 2,
      image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=800',
      title: 'Minimalist Retreat',
      price: '$2,850,000',
      location: 'Aspen, CO',
      beds: 4,
      baths: 4,
      sqft: '4,100',
    },
    {
      id: 3,
      image: 'https://images.unsplash.com/photo-1600607687920-4e2a09be1587?auto=format&fit=crop&q=80&w=800',
      title: 'Coastal Masterpiece',
      price: '$8,900,000',
      location: 'Malibu, CA',
      beds: 6,
      baths: 7,
      sqft: '8,500',
    }
  ];

  return (
    <div className="home fade-in">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-background">
          <img src="https://images.unsplash.com/photo-1613490908571-9ce2249dd49e?auto=format&fit=crop&q=80&w=2000" alt="Luxury Home" />
          <div className="hero-overlay"></div>
        </div>
        
        <div className="container hero-content text-center">
          <h1 className="hero-title fade-in" style={{animationDelay: '0.1s'}}>
            Find the perfect home.
            <br />
            Simply beautiful.
          </h1>
          <p className="hero-subtitle fade-in" style={{animationDelay: '0.3s'}}>
            Discover a curated collection of premium real estate, designed for modern living.
          </p>
          
          <div className="hero-search fade-in" style={{animationDelay: '0.5s'}}>
            <Search size={20} color="var(--text-secondary)" />
            <input type="text" placeholder="Search by city, neighborhood, or zip" />
            <button className="btn-primary">Search</button>
          </div>
        </div>
      </section>

      {/* Featured Section */}
      <section className="section featured-section container">
        <div className="section-header">
          <h2 className="section-title">Featured Properties</h2>
          <a href="#" className="view-all">View all <ArrowRight size={16} /></a>
        </div>
        
        <div className="properties-grid">
          {featuredProperties.map((prop, index) => (
            <div key={prop.id} style={{ animationDelay: `${0.2 * (index + 1)}s` }} className="fade-in">
              <PropertyCard {...prop} />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
