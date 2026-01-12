import { useState, useEffect, useCallback } from 'react';

interface AnimatedHeadlineProps {
  sentences: string[];
  interval?: number; // Time between sentence changes (ms)
  className?: string;
}

export function AnimatedHeadline({ 
  sentences, 
  interval = 3000,
  className = '' 
}: AnimatedHeadlineProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(true);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  // Check for reduced motion preference
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);

    const handleChange = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches);
    };

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  const cycleToNext = useCallback(() => {
    setIsVisible(false);
    // Wait for fade-out animation, then switch text and fade in
    setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % sentences.length);
      setIsVisible(true);
    }, 600); // Match the CSS animation duration
  }, [sentences.length]);

  useEffect(() => {
    // If reduced motion is preferred, don't animate
    if (prefersReducedMotion) return;

    const timer = setInterval(() => {
      cycleToNext();
    }, interval);

    return () => clearInterval(timer);
  }, [interval, cycleToNext, prefersReducedMotion]);

  // For reduced motion: just show all sentences or first one
  if (prefersReducedMotion) {
    return (
      <span className={className}>
        {sentences[0]}
      </span>
    );
  }

  return (
    <span 
      className={`animated-headline ${isVisible ? 'headline-visible' : 'headline-hidden'} ${className}`}
      aria-live="polite"
      aria-atomic="true"
    >
      {sentences[currentIndex]}
    </span>
  );
}
