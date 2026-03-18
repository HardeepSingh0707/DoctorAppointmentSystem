import React, { useState } from 'react';
import './Gallery.css';

const Gallery = () => {
  const [activeImage, setActiveImage] = useState(null);

  const images = [
    {
      src: 'https://images.unsplash.com/photo-1551190822-a9333d879b1f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
      alt: 'Modern Hospital Building'
    },
    {
      src: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
      alt: 'Medical Equipment'
    },
    {
      src: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
      alt: 'Doctor Consulting Patient'
    },
    {
      src: 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
      alt: 'Medical Laboratory'
    },
    {
      src: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
      alt: 'Emergency Room'
    },
    {
      src: 'https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
      alt: 'Medical Staff'
    }
  ];

  return (
    <div className="gallery">
      <div className="container">
        <h2>Our Facilities & Services</h2>
        <p className="gallery-description">Explore our state-of-the-art medical facilities and dedicated healthcare professionals.</p>
        <div className="gallery-grid">
          {images.map((image, index) => (
            <div
              key={index}
              className="gallery-item"
              onClick={() => setActiveImage(image)}
            >
              <img src={image.src} alt={image.alt} />
              <div className="gallery-overlay">
                <h4>{image.alt}</h4>
              </div>
            </div>
          ))}
        </div>

        {activeImage && (
          <div className="gallery-modal" onClick={() => setActiveImage(null)}>
            <div className="gallery-modal-content" onClick={(e) => e.stopPropagation()}>
              <button
                className="gallery-modal-close"
                onClick={() => setActiveImage(null)}
                aria-label="Close"
              >
                &times;
              </button>
              <img src={activeImage.src} alt={activeImage.alt} />
              <div className="gallery-modal-caption">{activeImage.alt}</div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Gallery;