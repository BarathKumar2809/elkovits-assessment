import Hero from './components/Hero';
import ValueProposition from './components/ValueProposition';
import Products from './components/Products';
import Testimonials from './components/Testimonials';
import BeforeAfter from './components/BeforeAfter';
import TrustSignals from './components/TrustSignals';
import FAQ from './components/FAQ';
import EmailSignup from './components/EmailSignup';
import Footer from './components/Footer';
import ChatWidget from './components/ChatWidget';
import './App.css';

function App() {
  return (
    <div className="App">
      <Hero />
      <ValueProposition />
      <Products />
      <BeforeAfter />
      <Testimonials />
      <TrustSignals />
      <FAQ />
      <EmailSignup />
      <Footer />
      <ChatWidget />
    </div>
  );
}

export default App;
