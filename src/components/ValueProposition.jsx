import './ValueProposition.css';

const ValueProposition = () => {
  return (
    <section className="value-prop" id="value-prop">
      <div className="container">
        <div className="section-header text-center">
          <h2>Science Meets Nature</h2>
          <p>Experience the perfect blend of clinically-proven ingredients and natural botanicals</p>
        </div>
        <div className="value-grid">
          <div className="value-card fade-in-up">
            <div className="value-icon">🧪</div>
            <h3>Clinically Tested</h3>
            <p>Proven results in 30 days with visible reduction in fine lines and wrinkles</p>
          </div>
          <div className="value-card fade-in-up">
            <div className="value-icon">🌿</div>
            <h3>100% Natural</h3>
            <p>No harsh chemicals, parabens, or sulfates. Only pure, natural ingredients</p>
          </div>
          <div className="value-card fade-in-up">
            <div className="value-icon">✨</div>
            <h3>Visible Results</h3>
            <p>See dramatic improvements or get your money back - guaranteed</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ValueProposition;
