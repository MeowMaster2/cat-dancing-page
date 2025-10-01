import React from 'react';
import './AnimationControls.css';

function AnimationControls({ isAnimating, onToggle }) {
  return (
    <div className="controls-container">
      <h1 className="title">🐱 Dancing Cat 🐱</h1>
      <button className="control-button" onClick={onToggle}>
        {isAnimating ? '⏸ Pause' : '▶ Play'}
      </button>
      <p className="subtitle">
        {isAnimating ? 'Watch me dance!' : 'Click play to see me dance!'}
      </p>
    </div>
  );
}

export default AnimationControls;
