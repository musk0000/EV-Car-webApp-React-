import React, { useState } from 'react';
import './Slider.css';
import slides from './SliderData';
import { useTranslation } from 'react-i18next';

const CarouselSlider = () => {
  const [current, setCurrent] = useState(0);

  // How many slides per "page"
  const slidesPerPage = Math.ceil(slides.length / 2);

  // Only show 2 dot positions (0% and 100%)
  const goToSlide = (index) => {
    setCurrent(index);
  };

  return (
    <div className="slider-wrapper">
      <div
        className="slider-track"
        style={{
          transform: `translateX(-${current * 100}%)`,
        }}
      >
        {slides.map((slide, index) => (
          <div key={index} className="slide-card">
            <img src={slide.image} alt={slide.title} className="slide-image" />
            <div className="slide-content">
              <p className="slide-type">{slide.type}</p>
              <h2 className="slide-title">{slide.title}</h2>
              <p className="slide-desc">{slide.desc}</p>
              <div className="slide-buttons">
                {slide.buttons.map((btn, i) => (
                  <button
                    key={i}
                    className={`slide-button ${
                      btn.style === 'primary' ? 'primary' : 'secondary'
                    }`}
                  >
                    {btn.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="dots-container">
        {[0, 1].map((dotIndex) => (
          <div
            key={dotIndex}
            onClick={() => goToSlide(dotIndex)}
            className={`dot ${current === dotIndex ? 'active' : ''}`}
          ></div>
        ))}
      </div>
    </div>
  );
};

export default CarouselSlider;
