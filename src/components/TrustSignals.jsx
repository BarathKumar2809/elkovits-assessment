import './TrustSignals.css';

const TrustSignals = () => {
  return (
    <section className="trust-signals" id="trust">
      <div className="container">
        <div className="trust-grid">
          <div className="trust-badge">
            <div className="badge-icon">✓</div>
            <h4>Dermatologist Tested</h4>
            <p>Clinically proven safe and effective</p>
          </div>
          <div className="trust-badge">
            <div className="badge-icon">🐰</div>
            <h4>Cruelty-Free</h4>
            <p>Never tested on animals</p>
          </div>
          <div className="trust-badge">
            <div className="badge-icon">🌿</div>
            <h4>USDA Organic</h4>
            <p>100% natural ingredients</p>
          </div>
          <div className="trust-badge">
            <div className="badge-icon">🇮🇳</div>
            <h4>Made in India</h4>
            <p>Proudly manufactured in Bharat</p>
          </div>
          <div className="trust-badge">
            <div className="badge-icon">💰</div>
            <h4>60-Day Guarantee</h4>
            <p>Money-back if not satisfied</p>
          </div>
          <div className="trust-badge">
            <div className="badge-icon">🔒</div>
            <h4>Secure Checkout</h4>
            <p>SSL encrypted payments</p>
          </div>
        </div>
        
        <div className="payment-methods">
          <p>We Accept:</p>
          <div className="payment-icons">
            <span>💳 Visa</span>
            <span>💳 Mastercard</span>
            <span>💳 AmEx</span>
            <span>💳 PayPal</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustSignals;
