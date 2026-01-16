import "./Hero.css";
import heroProduct from "../assets/images/hero-product.png";

const Hero = () => {
  return (
    <section className="hero" id="hero">
      <div className="container">
        <div className="hero-content">
          <div className="hero-text">
            <div className="hero-badge pulse">
              <span>✨ Limited Time Offer - 30% Off</span>
            </div>
            <h1 className="fade-in-up">
              Reveal Your Most <span className="text-accent">Radiant</span> Skin
            </h1>
            <p className="hero-subtitle fade-in-up">
              Clinically-proven anti-aging formula with 100% natural
              ingredients. Transform your skin in just 30 days.
            </p>
            <div className="hero-cta fade-in-up">
              <button className="btn btn-primary btn-large">
                Shop Now - Save 30%
              </button>
              <button className="btn btn-secondary btn-large">
                See Results
              </button>
            </div>
            <div className="hero-trust">
              <p>✓ Trusted by 100,000+ customers worldwide</p>
              <p>✓ 60-Day Money-Back Guarantee</p>
            </div>
          </div>
          <div className="hero-image">
            <img
              src={heroProduct}
              alt="LuxeGlow Skincare Collection"
              className="product-float"
            />
          </div>
        </div>
      </div>
      <div className="hero-timer">
        <div className="container">
          <div className="timer-content">
            <span>⏰ Flash Sale Ends In:</span>
            <div className="countdown">
              <div className="time-unit">
                <span className="time-value" id="hours">
                  23
                </span>
                <span className="time-label">Hours</span>
              </div>
              <div className="time-unit">
                <span className="time-value" id="minutes">
                  59
                </span>
                <span className="time-label">Minutes</span>
              </div>
              <div className="time-unit">
                <span className="time-value" id="seconds">
                  45
                </span>
                <span className="time-label">Seconds</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
