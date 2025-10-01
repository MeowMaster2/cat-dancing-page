import React from 'react';
import catImage from '../assets/images/cat.svg';
import './DancingCat.css';

function DancingCat({ isAnimating }) {
  return (
    <div className="dancing-cat-container">
      <img
        src={catImage}
        alt="Dancing Cat"
        className={`dancing-cat ${isAnimating ? 'animate' : ''}`}
      />
    </div>
  );
}

export default DancingCat;
