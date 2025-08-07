import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';

function App() {
  const { i18n, t } = useTranslation();

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
  };

  return (
    <BrowserRouter>
      {/* <div style={{ padding: 10 }}>
        {/* <button onClick={() => changeLanguage('en')}>English</button>
        <button onClick={() => changeLanguage('fr')}>Français</button> */}
        {/* <nav style={{ marginTop: 10 }}>
          <Link to="/">{t('home')}</Link> |{' '}
          <Link to="/about">{t('about')}</Link> |{' '}
          <Link to="/contact">{t('contact')}</Link>
        </nav>
      </div> */} 

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
