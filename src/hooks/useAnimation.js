import { useState } from 'react';

export function useAnimation() {
  const [isAnimating, setIsAnimating] = useState(false);

  const toggleAnimation = () => {
    setIsAnimating(prev => !prev);
  };

  return { isAnimating, toggleAnimation };
}
