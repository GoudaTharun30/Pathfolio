import React, { useEffect, useRef, useState } from 'react';
import { API } from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function FloatingAiChat() {
  const { currentUser } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [sending, setSending] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: 'ai',
      text: 'Hi! I am your AI Career Mentor. Ask me anything about skills, career roadmaps, resume tips, or learning steps!'
    }
  ]);
  const listRef = useRef(null);

  useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [messages, isOpen]);

  if (!currentUser) return null;

  const sendMessage = async () => {
    const prompt = input.trim();
    if (!prompt || sending) return;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: prompt }]);
    setSending(true);
    try {
      const res = await API.request('/ai/chat', {
        method: 'POST',
        body: JSON.stringify({ prompt })
      });
      setMessages(prev => [...prev, { role: 'ai', text: res.reply || 'I could not generate a reply.' }]);
    } catch (err) {
      setMessages(prev => [...prev, { role: 'ai', text: err?.message || 'Sorry, AI service is currently unavailable.' }]);
    } finally {
      setSending(false);
    }
  };

  return (
    <div id="floating-ai-container" style={{ display: 'block' }}>
      <button className="floating-ai-trigger" onClick={() => setIsOpen(v => !v)} title="Ask Pathfolio AI Assistant">
        <i className="fa-solid fa-robot" />
      </button>

      <div className="ai-chat-window" id="ai-chat-window" style={{ display: isOpen ? 'flex' : 'none' }}>
        <div className="ai-chat-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <i className="fa-solid fa-robot" style={{ color: 'var(--primary)' }} />
            <strong>Pathfolio AI Assistant</strong>
          </div>
          <button style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }} onClick={() => setIsOpen(false)}>
            <i className="fa-solid fa-xmark" />
          </button>
        </div>

        <div className="ai-chat-messages" id="ai-chat-messages" ref={listRef}>
          {messages.map((m, idx) => (
            <div key={idx} className={`chat-bubble ${m.role === 'user' ? 'chat-bubble-user' : 'chat-bubble-ai'}`}>
              {m.text}
            </div>
          ))}
          {sending && (
            <div className="chat-bubble chat-bubble-ai">
              <i className="fa-solid fa-spinner fa-spin" /> Thinking...
            </div>
          )}
        </div>

        <div className="ai-chat-input-area">
          <input
            type="text"
            id="ai-chat-input"
            className="form-control"
            placeholder="Ask career question..."
            value={input}
            disabled={sending}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') sendMessage();
            }}
          />
          <button className="btn btn-primary btn-sm" onClick={sendMessage} disabled={sending}>
            <i className="fa-solid fa-paper-plane" />
          </button>
        </div>
        <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', padding: '0.25rem 0.75rem 0.5rem', textAlign: 'center' }}>
          Messages are processed by third-party AI services.
        </div>
      </div>
    </div>
  );
}
