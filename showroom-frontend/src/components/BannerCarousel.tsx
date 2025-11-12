import React, { useState } from 'react';
import '../styles/BannerCarousel.css';

type BannerCarouselProps = {
  images?: string[];
  height?: number | string;
};

const BannerCarousel: React.FC<BannerCarouselProps> = ({ images = [], height = 240 }) => {
  const [index, setIndex] = useState(0);

  if (images.length === 0) {
    return (
      <div style={{ height, background: '#f5f5f5', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <span>No banners</span>
      </div>
    );
  }

  const prev = () => setIndex((i) => (i - 1 + images.length) % images.length);
  const next = () => setIndex((i) => (i + 1) % images.length);

  return (
    <div className="banner-carousel" style={{ height }}>
      <img src={images[index]} alt={`banner-${index}`} />
      <button onClick={prev} aria-label="previous" style={{ position: 'absolute', left: 8, top: '50%' }}>&lt;</button>
      <button onClick={next} aria-label="next" style={{ position: 'absolute', right: 8, top: '50%' }}>&gt;</button>
    </div>
  );
};

export default BannerCarousel;
