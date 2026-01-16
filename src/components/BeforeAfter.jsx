import { useState } from 'react';
import './BeforeAfter.css';

const BeforeAfter = () => {
  const [sliderPosition, setSliderPosition] = useState(50);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.max(0, Math.min(e.clientX - rect.left, rect.width));
    const percentage = (x / rect.width) * 100;
    setSliderPosition(percentage);
  };

  const handleTouchMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.max(0, Math.min(e.touches[0].clientX - rect.left, rect.width));
    const percentage = (x / rect.width) * 100;
    setSliderPosition(percentage);
  };

  return (
    <section className="before-after-section" id="results">
      <div className="container">
        <div className="section-header">
          <h2>Real Results</h2>
          <p>See the transformation in just 30 days</p>
        </div>

        <div className="comparison-container">
          <div 
            className="comparison-slider"
            onMouseMove={handleMouseMove}
            onTouchMove={handleTouchMove}
          >
            <div className="image-wrapper after-image">
              <div className="placeholder-image after-placeholder">
                <span>AFTER</span>
                <p>Radiant, Firm, Youthful</p>
              </div>
              <div className="label after-label">Day 30</div>
            </div>

            <div 
              className="image-wrapper before-image"
              style={{ width: `${sliderPosition}%` }}
            >
              <div className="placeholder-image before-placeholder">
                <span>BEFORE</span>
                <p>Dullness, Fine Lines</p>
              </div>
              <div className="label before-label">Day 1</div>
            </div>

            <div 
              className="slider-handle"
              style={{ left: `${sliderPosition}%` }}
            >
              <div className="slider-line"></div>
              <div className="slider-button">↔</div>
            </div>
          </div>
          
          <div className="result-stats">
            <div className="stat-card">
              <h3>97%</h3>
              <p>Saw brighter skin</p>
            </div>
            <div className="stat-card">
              <h3>94%</h3>
              <p>Reduced fine lines</p>
            </div>
            <div className="stat-card">
              <h3>92%</h3>
              <p>Firmer texture</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BeforeAfter;
