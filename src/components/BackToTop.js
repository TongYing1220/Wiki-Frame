import React, { useState, useEffect } from 'react';

const BackToTop = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const scrollContainer = document.querySelector('.home-page') || window;

    const getScrollTop = () => {
      if (scrollContainer === window) {
        return window.pageYOffset || document.documentElement.scrollTop || document.body.scrollTop || 0;
      }
      return scrollContainer.scrollTop;
    };

    const toggleVisibility = () => {
      if (getScrollTop() > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    scrollContainer.addEventListener('scroll', toggleVisibility);
    toggleVisibility();
    return () => scrollContainer.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    const scrollContainer = document.querySelector('.home-page');
    if (scrollContainer) {
      scrollContainer.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
      return;
    }

    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <div className="back-to-top" style={{ display: isVisible ? 'block' : 'none' }}>
      <button type="button" className="floating-action-button" onClick={scrollToTop}>↑ Top</button>
    </div>
  );
};

export default BackToTop;