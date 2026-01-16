import { useState } from 'react';
import './EmailSignup.css';

const EmailSignup = () => {
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    // Stop the form from causing a page reload
    e.preventDefault();
    
    // Set submitted to true to show the success message
    setSubmitted(true);
    
    // Log the data to console
    console.log('Lead captured:', { name, email });
  };

  return (
    <section className="email-signup" id="signup">
      <div className="container">
        <div className="signup-content">
          {!submitted ? (
            <>
              <h2>Get 15% Off + Free Guide</h2>
              <p>Join our glow list for exclusive tips, a free skincare guide, and 15% off your first order.</p>
              
              {step === 1 && (
                <div className="step-one">
                  <button 
                    className="btn btn-primary btn-large"
                    onClick={() => setStep(2)}
                  >
                    Unlock My 15% Discount
                  </button>
                  <p className="micro-copy">No credit card required. Unsubscribe anytime.</p>
                </div>
              )}

              {step === 2 && (
                <form className="signup-form fade-in" onSubmit={handleSubmit}>
                  <div className="input-group">
                    <input
                      type="text"
                      placeholder="Your Name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                      className="form-input"
                      autoFocus
                    />
                  </div>
                  <div className="input-group">
                    <input
                      type="email"
                      placeholder="Your Email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      className="form-input"
                    />
                  </div>
                  <button type="submit" className="btn btn-primary">
                    Claim My Discount Now
                  </button>
                </form>
              )}
            </>
          ) : (
            <div className="success-message">
              <h3>🎉 You're In!</h3>
              <p>Check your inbox for your 15% discount code and free guide.</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default EmailSignup;
