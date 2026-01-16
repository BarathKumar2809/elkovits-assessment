import { useState } from 'react';
import './FAQ.css';

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: "How does the risk-free guarantee work? (Like a free trial)",
      answer: "It's simple! Try LuxeGlow for 60 days. If you're not seeing the results you want, we'll refund you 100%. No return shipping fees, no hassle. It's effectively a risk-free trial on your terms."
    },
    {
      question: "Is my payment information secure?",
      answer: "Yes, 100%. We use bank-level 256-bit SSL encryption. We accept all major cards and PayPal, and we never store your sensitive credit card data on our servers."
    },
    {
      question: "Can I cancel or modify my order?",
      answer: "Absolutely. If you change your mind, just email us within 24 hours for an immediate cancellation or modification. We believe in total flexibility."
    },
    {
      question: "How soon will I see actual results?",
      answer: "Most users feel a texture difference in 3 days. Visibly distinct reduction in fine lines typically appears around the 21-30 day mark of consistent daily use."
    },
    {
      question: "Is this safe for sensitive skin?",
      answer: "Yes. Our formula is hypoallergenic, dermatologist-tested, and free from common irritants like sulfates and parabens. We use soothing botanicals ideal for reactive skin."
    }
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="faq" id="faq">
      <div className="container">
        <div className="section-header text-center">
          <h2>Frequently Asked Questions</h2>
          <p>Everything you need to know about LuxeGlow</p>
        </div>

        <div className="faq-list">
          {faqs.map((faq, index) => (
            <div key={index} className={`faq-item ${openIndex === index ? 'active' : ''}`}>
              <button className="faq-question" onClick={() => toggleFAQ(index)}>
                <span>{faq.question}</span>
                <span className="faq-icon">{openIndex === index ? '−' : '+'}</span>
              </button>
              <div className="faq-answer">
                <p>{faq.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
