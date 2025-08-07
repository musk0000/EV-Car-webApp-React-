import React, { useState, useEffect } from 'react';
import './Carousel.css';

const Carousel = ({ slides, renderContent }) => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!slides || slides.length === 0) return;
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 7000);
    return () => clearInterval(interval);
  }, [slides]);

  if (!slides || slides.length === 0) return null;

  const slide = slides[current];

  return (
    <div className="hero" style={{ backgroundImage: `url(${slide.image})` }}>
      <div className="hero-content">{renderContent(slide)}</div>

      {/* Carousel Dots */}
      <div className="dots">
        {slides.map((_, index) => (
          <span
            key={index}
            className={`dot ${index === current ? 'active' : ''}`}
            onClick={() => setCurrent(index)}
          />
        ))}
      </div>
    </div>
  );
};

export default Carousel;
