import React, { useState, useRef, useEffect } from 'react';
import { chatAPI } from '../services/api';

const SUGGESTIONS = [
  'How to prepare for MDCAT?',
  'NUST admission requirements',
  'Calculate my aggregate',
  'Merit scholarship info',
  'Best CS universities',
  'FYP topic ideas',
];

const BotAvatar = () => (
  <div className="humraahi-avatar">
    <svg viewBox="0 0 40 40" fill="none">
      <circle cx="20" cy="20" r="20" fill="url(#botGrad)" />
      <text x="20" y="26" textAnchor="middle" fill="white" fontSize="14" fontWeight="700">H</text>
      <defs>
        <linearGradient id="botGrad" x1="0" y1="0" x2="40" y2="40">
          <stop stopColor="#D4A843" />
          <stop offset="1" stopColor="#B8922E" />
        </linearGradient>
      </defs>
    </svg>
  </div>
);

const TypingIndicator = () => (
  <li className="humraahi-message bot">
    <BotAvatar />
    <div className="humraahi-bubble bot-bubble typing">
      <span /><span /><span />
    </div>
  </li>
);

const HumraahiChat = () => {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: 'bot',
      text: "Assalam o Alaikum! I'm Humraahi — Pakistan's BERT-powered academic counselor. How can I help you today?",
      model: 'DistilBERT',
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [conversationId, setConversationId] = useState(null);
  const chatBodyRef = useRef(null);

  useEffect(() => {
    if (chatBodyRef.current) {
      chatBodyRef.current.scrollTop = chatBodyRef.current.scrollHeight;
    }
  }, [messages, loading]);

  const sendMessage = async (text) => {
    const userMsg = text.trim();
    if (!userMsg || loading) return;

    setInput('');
    setMessages((prev) => [...prev, { role: 'user', text: userMsg }]);
    setLoading(true);

    try {
      const { data } = await chatAPI.sendMessage(userMsg, conversationId);
      setConversationId(data.conversationId);
      setMessages((prev) => [...prev, {
        role: 'bot',
        text: data.response || data.reply,
        model: data.engine || data.model || 'AI',
        confidence: data.confidence,
      }]);
    } catch {
      setMessages((prev) => [...prev, {
        role: 'bot',
        text: "I'm here to help! Ask about MDCAT, ECAT, admissions, scholarships, or career guidance.",
        model: 'DistilBERT (offline)',
      }]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <>
      {/* Toggle button — CodingNepal-style floating toggler */}
      <button
        className={`humraahi-toggler ${open ? 'open' : ''}`}
        onClick={() => setOpen(!open)}
        aria-label="Toggle Humraahi chatbot"
      >
        {open ? (
          <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
            <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z" />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor">
            <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 14H6l-2 2V4h16v12z" />
          </svg>
        )}
      </button>

      {/* Chat popup */}
      <div className={`humraahi-popup ${open ? 'show' : ''}`}>
        <div className="humraahi-header">
          <div className="humraahi-header-info">
            <BotAvatar />
            <div>
              <h3>Humraahi</h3>
              <p><span className="online-dot" /> Online · DistilBERT AI</p>
            </div>
          </div>
          <button className="humraahi-close" onClick={() => setOpen(false)} aria-label="Close chat">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
              <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z" />
            </svg>
          </button>
        </div>

        <ul className="humraahi-body" ref={chatBodyRef}>
          {messages.map((msg, i) => (
            <li key={i} className={`humraahi-message ${msg.role}`}>
              {msg.role === 'bot' && <BotAvatar />}
              <div className={`humraahi-bubble ${msg.role === 'user' ? 'user-bubble' : 'bot-bubble'}`}>
                <p>{msg.text}</p>
                {msg.role === 'bot' && msg.model && (
                  <span className="bert-badge">🧠 {msg.model}</span>
                )}
              </div>
            </li>
          ))}
          {loading && <TypingIndicator />}
        </ul>

        {messages.length <= 1 && !loading && (
          <div className="humraahi-suggestions">
            {SUGGESTIONS.map((s) => (
              <button key={s} onClick={() => sendMessage(s)}>{s}</button>
            ))}
          </div>
        )}

        <form className="humraahi-footer" onSubmit={handleSubmit}>
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleSubmit(e);
              }
            }}
            placeholder="Ask about MDCAT, ECAT, admissions..."
            rows={1}
          />
          <button type="submit" disabled={!input.trim() || loading} aria-label="Send message">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
              <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
            </svg>
          </button>
        </form>
      </div>
    </>
  );
};

export default HumraahiChat;
