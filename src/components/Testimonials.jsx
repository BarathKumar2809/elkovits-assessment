import { useState } from 'react';
import './Testimonials.css';

const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      name: 'Priya Sharma',
      age: 28,
      location: 'Mumbai, MH',
      rating: 5,
      text: 'After just 30 days, my skin looks radiant! The fine lines around my eyes have dramatically reduced. I get compliments everywhere in Mumbai!',
      image: '👩'
    },
    {
      id: 2,
      name: 'Ananya Patil',
      age: 34,
      location: 'Bangalore, KA',
      rating: 5,
      text: 'I\'ve tried countless products, but nothing compares to LuxeGlow. Perfect for Indian skin tone and weather. Brighter, firmer, and glowing.',
      image: '👩‍🦰'
    },
    {
      id: 3,
      name: 'Diya Mehta',
      age: 45,
      location: 'New Delhi, DL',
      rating: 5,
      text: 'The 3-step system is so easy to follow amidst my busy schedule. My skin feels softer and looks youthful. Worth every rupee!',
      image: '👩‍🦱'
    }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="testimonials" id="testimonials">
      <div className="container">
        <div className="section-header text-center">
          <h2>What Our Customers Say</h2>
          <p>Join thousands of women who have transformed their skin</p>
          <div className="overall-rating">
            <span className="stars">⭐⭐⭐⭐⭐</span>
            <span className="rating-text">4.9/5 from 12,847 reviews</span>
          </div>
        </div>

        <div className="testimonial-carousel">
          <button className="carousel-btn prev" onClick={prevTestimonial}>‹</button>
          
          <div className="testimonial-card">
            <div className="testimonial-avatar">
              <span className="avatar-emoji">{testimonials[currentIndex].image}</span>
            </div>
            <div className="testimonial-rating">
              {'⭐'.repeat(testimonials[currentIndex].rating)}
            </div>
            <p className="testimonial-text">"{testimonials[currentIndex].text}"</p>
            <div className="testimonial-author">
              <h4>{testimonials[currentIndex].name}</h4>
              <p>{testimonials[currentIndex].age} years old, {testimonials[currentIndex].location}</p>
            </div>
          </div>

          <button className="carousel-btn next" onClick={nextTestimonial}>›</button>
        </div>

        <div className="carousel-dots">
          {testimonials.map((_, index) => (
            <button
              key={index}
              className={`dot ${index === currentIndex ? 'active' : ''}`}
              onClick={() => setCurrentIndex(index)}
            />
          ))}
        </div>

        <div className="featured-in">
          <p>As Featured In:</p>
          <div className="media-logos">
            <span>VOGUE</span>
            <span>ELLE</span>
            <span>HARPER'S BAZAAR</span>
            <span>ALLURE</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
