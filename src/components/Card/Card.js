import React from 'react';
import './Card.css';

const Card = ({ title, description, button1, button2 }) => {
  return (
    <div className="card-info">
      <div className="card-title">
        <h2>{title}</h2>
      </div>

      <div className="card-description">
        <p>{description}</p>
      </div>

      <div className="card-buttons">
        {button1 && <button className="btn btn-black">{button1}</button>}
        {button2 && <button className="btn btn-light">{button2}</button>}
      </div>
    </div>
  );
};

export default Card;
