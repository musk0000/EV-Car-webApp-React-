import React from 'react';
import { useTranslation } from 'react-i18next';

import Navbar from '../components/Nav/Navbar';
import Carousel from '../components/Carousel/Carousel';
import Slider from '../components/Slider/Slider';
import BlogCard from '../components/BlogCard/BlogCard';
import Card from '../components/Card/Card';
import Badge from '../components/Badge/Badge.js';
import { FaBolt } from 'react-icons/fa';
import PromoSlide from '../components/PromoSlide/PromoSlide';
import Footer from '../components/Footer/Footer';

function Home() {
  const { t } = useTranslation();

  const carSlides = [
    {
      image: 'https://digitalassets.tesla.com/tesla-contents/image/upload/f_auto,q_auto/Homepage-Promotional-Carousel-Model-Y-Desktop-RHD.png',
      title: t('carousel.0.title'),
      subtitle: t('carousel.0.subtitle'),
    },
    {
      image: 'https://digitalassets.tesla.com/tesla-contents/image/upload/f_auto,q_auto/Homepage-Promotional-Carousel-Model-3-Desktop-RHD.png',
      title: t('carousel.1.title'),
      subtitle: t('carousel.1.subtitle'),
    },
  ];

  return (
    <>
      <Navbar />

      <Carousel
        slides={carSlides}
        renderContent={(slide) => (
          <>
            <h1>{slide.title}</h1>
            <p>{slide.subtitle}</p>
            <div className="buttons">
              <button className="primary">{t('buttons.order')}</button>
              <button className="secondary">{t('buttons.learn')}</button>
            </div>
          </>
        )}
      />

      <div>
        <Slider />
      </div>

      {/* Blog card section */}
      <div className="card-container">
        <BlogCard
          image="https://digitalassets.tesla.com/tesla-contents/image/upload/f_auto,q_auto/Homepage-Grid-Charging.png"
          title={t('blogCards.chargingTitle')}
          description={t('blogCards.chargingDesc')}
          buttonLabel={t('buttons.learn')}
          link="#"
        />
        <BlogCard
          image="https://digitalassets.tesla.com/tesla-contents/image/upload/f_auto,q_auto/Homepage-Grid-Accessories-Global.png"
          title={t('blogCards.shopTitle')}
          description={t('blogCards.shopDesc')}
          buttonLabel={t('buttons.shopNow')}
          link="#"
        />
      </div>

      {/* Grayscale map and card */}
      <div style={{ display: 'flex', justifyContent: 'center', marginTop: '40px' }}>
        <div
          style={{
            position: 'relative',
            width: '70%',
            maxWidth: '1200px',
            height: '550px',
            overflow: 'hidden',
            borderRadius: '12px',
            boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
          }}
        >
          <iframe
            title="Tesla HQ Map"
            src="https://www.google.com/maps/embed?pb=!1m16!1m12!1m3!1d28842.1986801926!2d101.64423359999999!3d3.1057098499999998!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!2m1!1stesla%20hq!5e1!3m2!1sen!2smy!4v1752833281559!5m2!1sen!2smy"
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              border: 0,
            }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>

        <div className="App">
          <Card
            title={t('card.title')}
            description={t('card.desc')}
            button1={t('buttons.viewNetwork')}
            button2={t('buttons.learn')}
          />
        </div>

        <div
          style={{
            marginTop: '100px',
            textAlign: 'center',
            transform: 'scale(1)',
            padding: '40px',
          }}
        >
          <Badge value={135} label={t('badge.label')} icon={<FaBolt />} />
        </div>
      </div>

      {/* Promo Slides */}
      <div
        style={{
          display: 'flex',
          gap: '20px',
          padding: '40px 40px 0',
          boxSizing: 'border-box',
        }}
      >
        <PromoSlide
          title={t('promo.powerwallTitle')}
          description={t('promo.powerwallDesc')}
          image="https://digitalassets.tesla.com/tesla-contents/image/upload/f_auto,q_auto/Homepage-Card-Powerwall-2-Desktop.jpg"
          buttonLabel={t('buttons.learn')}
        />
        <PromoSlide
          title={t('promo.megapackTitle')}
          description={t('promo.megapackDesc')}
          image="https://digitalassets.tesla.com/tesla-contents/image/upload/f_auto,q_auto/Homepage-Card-Megapack-Desktop.jpg"
          buttonLabel={t('buttons.learn')}
        />
      </div>

      <Footer />
    </>
  );
}

export default Home;
