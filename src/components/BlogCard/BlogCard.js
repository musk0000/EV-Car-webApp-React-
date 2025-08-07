// src/components/BlogCard/BlogCard.js
import React from 'react';
import './BlogCard.css';

const BlogCard = ({ image, title, description, buttonLabel, link }) => {
  return (
    <a href={link} className="blog-card">
      <img
        src={image}
        alt={title}
        className="blog-card-image"
      />
      <div className="blog-card-content">
        <h5 className="blog-card-title">{title}</h5>
        <p className="blog-card-desc">{description}</p>
        <button className="blog-card-button">{buttonLabel}</button>
      </div>
    </a>
  );
};

export default BlogCard;
