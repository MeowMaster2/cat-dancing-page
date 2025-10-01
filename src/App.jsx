import React from 'react';
import DancingCat from './components/DancingCat';
import AnimationControls from './components/AnimationControls';
import { useAnimation } from './hooks/useAnimation';
import './styles/global.css';

function App() {
  const { isAnimating, toggleAnimation } = useAnimation();

  return (
    <div className="app">
      <AnimationControls isAnimating={isAnimating} onToggle={toggleAnimation} />
      <DancingCat isAnimating={isAnimating} />
    </div>
  );
}

export default App;
