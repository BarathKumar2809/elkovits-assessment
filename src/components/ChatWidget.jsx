import { useState, useRef, useEffect } from 'react';
import './ChatWidget.css';

const ChatWidget = () => {
  // State for opening/closing the chat
  const [isOpen, setIsOpen] = useState(false);
  
  // State for messages
  const [messages, setMessages] = useState([
    { type: 'bot', text: 'Hi there! 👋 Welcome to LuxeGlow. How can I help you achieve radiant skin today?' }
  ]);

  // State to show if bot is typing
  const [isTyping, setIsTyping] = useState(false);
  
  const messagesEndRef = useRef(null);

  // Function to scroll to bottom
  const scrollToBottom = () => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  };

  // Run this when messages change
  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  // Options for the user to click
  const options = [
    { label: "Recommended Routine?", response: "For best results, we recommend our 3-Step System: Cleanse, Serum, then Moisturize. It's safe for sensitive skin too! ✨" },
    { label: "Where is my order?", response: "You can track your order status by checking the link in your confirmation email. Need human help? Email support@luxeglow.com." },
    { label: "Discount Code?", response: "Yes! Sign up for our newsletter at the bottom of the page to instantly unlock 15% off your first order! 🎉" }
  ];

  // Handle when user clicks an option
  const handleOptionClick = (option) => {
    // Add the user message
    const newUserMessage = { type: 'user', text: option.label };
    setMessages([...messages, newUserMessage]);
    
    setIsTyping(true);

    // Wait 1.5 seconds then show bot answer
    setTimeout(() => {
      setIsTyping(false);
      const newBotMessage = { type: 'bot', text: option.response };
      setMessages((prevMessages) => [...prevMessages, newBotMessage]);
    }, 1500);
  };

  return (
    <div>
      <button 
        className={`chat-toggle ${isOpen === true ? 'open' : ''}`}
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Toggle chat"
      >
        {isOpen === true ? '✕' : '💬'}
      </button>

      <div className={`chat-window ${isOpen === true ? 'visible' : ''}`}>
        <div className="chat-header">
          <div className="avatar-wrapper">
            <span className="avatar">👩‍💼</span>
            <span className="status-dot"></span>
          </div>
          <div className="header-info">
            <h3>Glow Expert</h3>
            <p>Online now</p>
          </div>
        </div>

        <div className="chat-messages">
          {messages.map((msg, index) => (
            <div key={index} className={`message ${msg.type}`}>
              {msg.text}
            </div>
          ))}
          {isTyping === true && (
            <div className="message bot typing">
              <span>●</span><span>●</span><span>●</span>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        <div className="chat-options">
          {options.map((opt, index) => (
            <button key={index} onClick={() => handleOptionClick(opt)}>
              {opt.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ChatWidget;
