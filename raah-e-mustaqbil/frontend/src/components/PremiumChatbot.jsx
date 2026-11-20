import React, { useState, useRef, useEffect, useCallback } from 'react';
import { chatAPI } from '../services/api';

const SUGGESTIONS = [
  { icon: '📚', text: 'How to prepare for MDCAT?' },
  { icon: '🎯', text: 'Best career path after ICS' },
  { icon: '🏛️', text: 'NUST admission requirements' },
  { icon: '📊', text: 'Calculate my aggregate' },
  { icon: '💻', text: 'FYP topic ideas for CS' },
  { icon: '💼', text: 'Internship opportunities' },
  { icon: '🌍', text: 'Study abroad options' },
  { icon: '📝', text: 'Study tips for exams' },
];

const BotAvatar = () => (
  <div className="w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #D4A843, #B8922E)' }}>
    <span style={{ color: '#0F3327', fontSize: '13px', fontWeight: 700 }}>S</span>
  </div>
);

const UserAvatar = () => (
  <div className="w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center" style={{ background: 'rgba(255,255,255,0.08)' }}>
    <svg viewBox="0 0 24 24" width="16" height="16" fill="white"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" /></svg>
  </div>
);

const TypingIndicator = () => (
  <div className="flex items-end gap-2 mb-4">
    <BotAvatar />
    <div style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '16px 16px 16px 4px', padding: '12px 16px' }}>
      <div className="flex gap-1.5 items-center">
        <div className="w-2 h-2 rounded-full animate-bounce" style={{ background: 'rgba(212,168,67,0.6)', animationDelay: '0ms' }} />
        <div className="w-2 h-2 rounded-full animate-bounce" style={{ background: 'rgba(212,168,67,0.6)', animationDelay: '150ms' }} />
        <div className="w-2 h-2 rounded-full animate-bounce" style={{ background: 'rgba(212,168,67,0.6)', animationDelay: '300ms' }} />
      </div>
    </div>
  </div>
);

const renderMarkdown = (text) => {
  if (!text) return null;
  const lines = text.split('\n');
  const elements = [];
  let inList = false;
  let listItems = [];
  const processBold = (str) => {
    const parts = str.split(/\*\*(.*?)\*\*/g);
    return parts.map((part, j) => j % 2 === 1 ? <strong key={j} className="font-semibold" style={{ color: '#fff' }}>{part}</strong> : part);
  };

  lines.forEach((line, i) => {
    const trimmed = line.trim();
    if (/^\d+\.\s/.test(trimmed)) {
      if (inList && listItems.length > 0) { elements.push(<ol key={`ol-${i}`} className="list-decimal pl-5 space-y-1 my-2">{listItems}</ol>); listItems = []; }
      inList = true;
      listItems.push(<li key={i} style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.875rem' }}>{processBold(trimmed.replace(/^\d+\.\s/, ''))}</li>);
    } else if (/^[-•*]\s/.test(trimmed)) {
      if (!inList) inList = true;
      listItems.push(<li key={i} style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.875rem' }}>{processBold(trimmed.replace(/^[-•*]\s/, ''))}</li>);
    } else if (/^#{1,3}\s/.test(trimmed)) {
      if (inList && listItems.length > 0) { elements.push(<ol key={`ol-${i}`} className="list-decimal pl-5 space-y-1 my-2">{listItems}</ol>); listItems = []; inList = false; }
      const content = trimmed.replace(/^#{1,3}\s/, '');
      elements.push(<p key={i} className="font-bold mt-2 mb-1" style={{ color: '#fff' }}>{processBold(content)}</p>);
    } else if (trimmed === '') {
      if (inList && listItems.length > 0) { elements.push(<ol key={`ol-${i}`} className="list-decimal pl-5 space-y-1 my-2">{listItems}</ol>); listItems = []; inList = false; }
    } else {
      if (inList && listItems.length > 0 && !/^[-•*]\s/.test(trimmed) && !/^\d+\.\s/.test(trimmed)) { elements.push(<ol key={`ol-${i}`} className="list-decimal pl-5 space-y-1 my-2">{listItems}</ol>); listItems = []; inList = false; }
      elements.push(<p key={i} className="leading-relaxed" style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.875rem' }}>{processBold(trimmed)}</p>);
    }
  });
  if (inList && listItems.length > 0) elements.push(<ol key="ol-last" className="list-decimal pl-5 space-y-1 my-2">{listItems}</ol>);
  return elements;
};

const PremiumChatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMaximized, setIsMaximized] = useState(false);
  const [messages, setMessages] = useState([{
    id: 1, type: 'bot',
    content: "Assalam-o-Alaikum! I'm **Salah**, your AI career companion powered by advanced BERT AI.\n\nI can help you with:\n- Subject selection after matric\n- Career guidance & roadmap\n- University admission info\n- Entry test preparation (MDCAT/ECAT/NTS)\n- Internship & job guidance\n\n**From Confused to Confident — I'm here to guide your journey!**\n\nHow can I help you today?",
    timestamp: new Date(), model: 'DistilBERT + RAG', intent: 'greeting',
    followUpQuestions: ['Which career path is best for me?', 'How to prepare for MDCAT?', 'Best universities for CS in Pakistan?', 'Calculate my aggregate'],
    isWelcome: true,
  }]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [copiedId, setCopiedId] = useState(null);
  const [showSuggestions, setShowSuggestions] = useState(true);
  const [conversationId, setConversationId] = useState(null);
  const chatBodyRef = useRef(null);
  const inputRef = useRef(null);
  const recognitionRef = useRef(null);

  useEffect(() => { if (chatBodyRef.current) chatBodyRef.current.scrollTop = chatBodyRef.current.scrollHeight; }, [messages, isTyping]);
  useEffect(() => { if (isOpen && inputRef.current) inputRef.current.focus(); }, [isOpen]);

  useEffect(() => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
      recognitionRef.current = new SR();
      recognitionRef.current.continuous = false;
      recognitionRef.current.interimResults = false;
      recognitionRef.current.lang = 'en-US';
      recognitionRef.current.onresult = (e) => { setInput((p) => p + e.results[0][0].transcript); setIsListening(false); };
      recognitionRef.current.onerror = () => setIsListening(false);
      recognitionRef.current.onend = () => setIsListening(false);
    }
  }, []);

  const toggleVoice = useCallback(() => {
    if (!recognitionRef.current) return;
    if (isListening) { recognitionRef.current.stop(); setIsListening(false); }
    else { recognitionRef.current.start(); setIsListening(true); }
  }, [isListening]);

  const copyMessage = useCallback((text, id) => { navigator.clipboard.writeText(text); setCopiedId(id); setTimeout(() => setCopiedId(null), 2000); }, []);

  const sendMessage = useCallback(async (text) => {
    const userMsg = text.trim();
    if (!userMsg || isTyping) return;
    setInput(''); setShowSuggestions(false);
    setMessages((prev) => [...prev, { id: Date.now(), type: 'user', content: userMsg, timestamp: new Date() }]);
    setIsTyping(true);
    try {
      const { data } = await chatAPI.sendMessage(userMsg, conversationId);
      setConversationId(data.conversationId);
      setMessages((prev) => [...prev, {
        id: Date.now() + 1, type: 'bot', content: data.reply || data.response,
        timestamp: new Date(), model: data.model || 'DistilBERT + RAG',
        intent: data.intent, confidence: data.confidence, followUpQuestions: data.follow_up_questions,
      }]);
    } catch {
      setMessages((prev) => [...prev, {
        id: Date.now() + 1, type: 'bot',
        content: "I'm here to help! However, I couldn't connect to the backend. Make sure the backend is running on port 5001.",
        timestamp: new Date(), model: 'Offline Mode', intent: 'error',
      }]);
    } finally { setIsTyping(false); }
  }, [isTyping, conversationId]);

  const handleSubmit = (e) => { e.preventDefault(); sendMessage(input); };
  const clearChat = () => { setMessages([{ id: Date.now(), type: 'bot', content: "Chat cleared! How can I help you?", timestamp: new Date(), model: 'DistilBERT + RAG', isWelcome: true }]); setConversationId(null); };

  return (
    <>
      <button onClick={() => setIsOpen(!isOpen)} style={{ position: 'fixed', bottom: 24, right: 24, width: 56, height: 56, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1500, border: 'none', cursor: 'pointer', transition: 'all 0.4s cubic-bezier(0.22,1,0.36,1)', background: isOpen ? 'rgba(245,230,163,0.1)' : '#D4A843', boxShadow: isOpen ? 'none' : '0 4px 16px rgba(212,168,67,0.3)', color: isOpen ? '#F5E6A3' : '#0F3327' }} aria-label="Toggle chatbot">
        {isOpen ? <svg viewBox="0 0 24 24" width="22" height="22" fill="white"><path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z" /></svg> : <svg viewBox="0 0 24 24" width="26" height="26" fill="white"><path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 14H6l-2 2V4h16v12z" /></svg>}
      </button>

      {isOpen && (
        <div className={`fixed z-[1500] flex flex-col overflow-hidden transition-all duration-300 ${isMaximized ? 'inset-4 rounded-3xl' : 'bottom-24 right-6 w-[400px] max-h-[620px] rounded-3xl'}`} style={{ background: '#0A2119', border: '1px solid rgba(245,230,163,0.08)', boxShadow: '0 20px 60px -12px rgba(0,0,0,0.6)' }}>
          {/* Header */}
          <div className="px-4 py-3 flex items-center justify-between" style={{ background: 'linear-gradient(135deg, #1B4D3D, #0F3327)', borderBottom: '1px solid rgba(245,230,163,0.1)' }}>
            <div className="flex items-center gap-3">
              <BotAvatar />
              <div>
                <h3 className="text-white font-bold text-sm flex items-center gap-2">
                  Salah AI
                  <span className="px-1.5 py-0.5 rounded text-[10px] font-medium" style={{ background: 'rgba(255,255,255,0.2)' }}>BERT</span>
                </h3>
                <p className="text-[11px] flex items-center gap-1" style={{ color: 'rgba(255,255,255,0.8)' }}>
                  <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: '#00C853' }} />
                  Online · DistilBERT + RAG
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <button onClick={clearChat} className="w-8 h-8 rounded-lg flex items-center justify-center transition-colors" style={{ color: 'rgba(255,255,255,0.7)' }} title="Clear chat">
                <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z" /></svg>
              </button>
              <button onClick={() => setIsMaximized(!isMaximized)} className="w-8 h-8 rounded-lg flex items-center justify-center transition-colors" style={{ color: 'rgba(255,255,255,0.7)' }} title={isMaximized ? 'Restore' : 'Maximize'}>
                <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d={isMaximized ? "M5 16h3v3h2v-5H5v2zm3-8H5v2h5V5H8v3zm6 11h2v-3h3v-2h-5v5zm2-11V5h-2v5h5V8h-3z" : "M7 14H5v5h5v-2H7v-3zm-2-4h2V7h3V5H5v5zm12 7h-3v2h5v-5h-2v3zM14 5v2h3v3h2V5h-5z"} /></svg>
              </button>
              <button onClick={() => setIsOpen(false)} className="w-8 h-8 rounded-lg flex items-center justify-center transition-colors" style={{ color: 'rgba(255,255,255,0.7)' }}>
                <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z" /></svg>
              </button>
            </div>
          </div>

          {/* Chat Body */}
          <div ref={chatBodyRef} className="flex-1 overflow-y-auto p-4 space-y-4" style={{ background: '#0A2119' }}>
            {messages.map((msg) => (
              <div key={msg.id}>
                <div className={`flex items-end gap-2 ${msg.type === 'user' ? 'justify-end' : ''}`}>
                  {msg.type === 'bot' && <BotAvatar />}
                  <div className={`max-w-[85%] ${msg.type === 'user' ? 'order-1' : ''}`}>
                    <div className="px-4 py-3 rounded-2xl text-sm leading-relaxed" style={{
                      background: msg.type === 'user' ? 'linear-gradient(135deg, #D4A843, #E8C96B)' : 'rgba(245,230,163,0.05)',
                      color: msg.type === 'user' ? '#0F3327' : 'rgba(245,230,163,0.8)',
                      borderRadius: msg.type === 'user' ? '16px 16px 4px 16px' : '16px 16px 16px 4px',
                      border: msg.type === 'bot' ? '1px solid rgba(255,255,255,0.06)' : 'none',
                    }}>
                      {msg.type === 'bot' ? <div className="space-y-1">{renderMarkdown(msg.content)}</div> : msg.content}
                    </div>
                    {msg.type === 'bot' && (
                      <div className="flex items-center gap-2 mt-1.5 px-1">
                        {msg.model && <span className="text-[10px] px-2 py-0.5 rounded-full flex items-center gap-1" style={{ color: '#F5E6A3', background: 'rgba(212,168,67,0.08)', border: '1px solid rgba(212,168,67,0.1)' }}>{msg.model}</span>}
                        {msg.intent && <span className="text-[10px]" style={{ color: 'rgba(255,255,255,0.4)' }}>{msg.intent}</span>}
                        <button onClick={() => copyMessage(msg.content, msg.id)} className="ml-auto transition-colors" style={{ color: copiedId === msg.id ? '#00C853' : 'rgba(255,255,255,0.3)' }} title="Copy">
                          {copiedId === msg.id ? <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" /></svg> : <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><path d="M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12V1zm3 4H8c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm0 16H8V7h11v14z" /></svg>}
                        </button>
                      </div>
                    )}
                    {msg.type === 'user' && <p className="text-[10px] text-right mt-1 px-1" style={{ color: 'rgba(255,255,255,0.3)' }}>{msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>}
                  </div>
                  {msg.type === 'user' && <UserAvatar />}
                </div>
                {msg.type === 'bot' && msg.followUpQuestions?.length > 0 && (
                  <div className="ml-10 mt-2 flex flex-wrap gap-1.5">
                    {msg.followUpQuestions.map((q, i) => (
                      <button key={i} onClick={() => sendMessage(q)} className="text-xs px-3 py-1.5 rounded-full transition-all duration-200" style={{ border: '1px solid rgba(212,168,67,0.15)', background: 'rgba(212,168,67,0.05)', color: '#F5E6A3' }}
                        onMouseEnter={(e) => { e.currentTarget.style.background = '#D4A843'; e.currentTarget.style.color = '#0F3327'; }}
                        onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(212,168,67,0.05)'; e.currentTarget.style.color = '#F5E6A3'; }}
                      >{q}</button>
                    ))}
                  </div>
                )}
              </div>
            ))}
            {isTyping && <TypingIndicator />}
            {showSuggestions && messages.length <= 1 && !isTyping && (
              <div className="grid grid-cols-2 gap-2 mt-4">
                {SUGGESTIONS.map((s, i) => (
                  <button key={i} onClick={() => sendMessage(s.text)} className="flex items-center gap-2 px-3 py-2.5 rounded-xl text-left text-sm transition-all duration-200 group" style={{ border: '1px solid rgba(255,255,255,0.06)', background: 'rgba(255,255,255,0.03)', color: 'rgba(255,255,255,0.7)' }}
                    onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'rgba(212,168,67,0.2)'; e.currentTarget.style.background = 'rgba(212,168,67,0.05)'; }}
                    onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)'; e.currentTarget.style.background = 'rgba(255,255,255,0.03)'; }}
                  >
                    <span className="text-lg group-hover:scale-110 transition-transform">{s.icon}</span>
                    <span className="text-xs font-medium">{s.text}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Input Area */}
          <div className="px-4 py-3" style={{ borderTop: '1px solid rgba(245,230,163,0.08)', background: '#0A2119' }}>
            <form onSubmit={handleSubmit} className="flex items-end gap-2">
              <button type="button" onClick={toggleVoice} className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-all" style={{ background: isListening ? '#D50000' : 'rgba(255,255,255,0.05)', color: isListening ? 'white' : 'rgba(255,255,255,0.5)' }} title={isListening ? 'Stop' : 'Voice'}>
                <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M12 14c1.66 0 2.99-1.34 2.99-3L15 5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3zm5.3-3c0 3-2.54 5.1-5.3 5.1S6.7 14 6.7 11H5c0 3.41 2.72 6.23 6 6.72V21h2v-3.28c3.28-.48 6-3.3 6-6.72h-1.7z" /></svg>
              </button>
              <div className="flex-1 relative">
                <textarea ref={inputRef} value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSubmit(e); } }} placeholder="Ask about careers, universities, exams..." rows={1} className="w-full px-4 py-2.5 rounded-xl text-sm resize-none transition-all" style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)', color: '#fff', maxHeight: '80px', fontFamily: 'Inter, sans-serif' }} />
              </div>
              <button type="submit" disabled={!input.trim() || isTyping} className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-all disabled:opacity-40 disabled:cursor-not-allowed" style={{ background: input.trim() ? 'linear-gradient(135deg, #D4A843, #E8C96B)' : 'rgba(245,230,163,0.08)', color: input.trim() ? '#0F3327' : 'rgba(245,230,163,0.3)' }}>
                <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" /></svg>
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default PremiumChatbot;