import './Products.css';
import productSerum from '../assets/images/product-serum.png';
import productDayCream from '../assets/images/product-day-cream.png';

const Products = () => {
  const products = [
    {
      id: 1,
      name: 'Radiance Serum',
      step: 'Step 1',
      price: 1499,
      image: productSerum,
      description: 'Hyaluronic acid formula for deep hydration',
      rating: 4.9
    },
    {
      id: 2,
      name: 'Day Renewal Cream',
      step: 'Step 2',
      price: 1899,
      image: productDayCream,
      description: 'Vitamin C complex for brightening',
      rating: 4.8
    },
    {
      id: 3,
      name: 'Night Repair Treatment',
      step: 'Step 3',
      price: 2199,
      image: productSerum,
      description: 'Retinol formula for anti-aging',
      rating: 5.0
    }
  ];

  return (
    <section className="products" id="products">
      <div className="container">
        <div className="section-header text-center">
          <h2>The LuxeGlow 3-Step System</h2>
          <p>Complete skincare routine for radiant, youthful skin</p>
        </div>
        
        <div className="products-grid">
          {products.map((product) => (
            <div key={product.id} className="product-card fade-in-up">
              <div className="product-badge">{product.step}</div>
              <div className="product-image">
                <img src={product.image} alt={product.name} />
              </div>
              <div className="product-info">
                <h3>{product.name}</h3>
                <p>{product.description}</p>
                <div className="product-rating">
                  <span className="stars">⭐⭐⭐⭐⭐</span>
                  <span className="rating-value">{product.rating}</span>
                </div>
                <div className="product-price">
                  <span className="price">₹{product.price}</span>
                </div>
                <button className="btn btn-primary">Add to Cart</button>
              </div>
            </div>
          ))}
        </div>

        <div className="bundle-offer">
          <div className="bundle-content">
            <div className="bundle-badge">🎁 Best Value</div>
            <h3>Complete 3-Step System</h3>
            <p>Get all three products and save ₹1,100</p>
            <div className="bundle-pricing">
              <span className="original-price">₹5,597</span>
              <span className="bundle-price">₹4,499</span>
              <span className="savings">Save ₹1,100</span>
            </div>
            <button className="btn btn-primary btn-large">Buy Bundle Now</button>
            <p className="bundle-guarantee">✓ Free Shipping | ✓ 60-Day Money-Back Guarantee</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Products;
