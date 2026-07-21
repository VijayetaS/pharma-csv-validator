import React, { useState, useRef, useEffect } from 'react';
import ReactMarkdown from 'react-markdown';
import './ChatInterface.css';

const SUGGESTIONS = [
  'Review URS for FDA compliance',
  'Generate IQ test scripts',
  'Check ALCOA+ compliance',
  'Identify high risk functions',
  'Generate OQ test scripts',
];

function now() {
  return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

/**
 * ChatInterface — conversational AI panel for the validation workflow.
 *
 * @param {function} onSendMessage - Called with the message string; returns a Promise<string>.
 * @param {boolean}  disabled      - Disable input while workflow is initialising.
 */
function ChatInterface({ onSendMessage, disabled }) {
  const [messages, setMessages] = useState([
    {
      role: 'ai',
      text: 'Hello! I am the CSV Validation Assistant powered by IBM watsonx. Upload your URS document and confirm your validator profile to begin. You can also ask me about regulatory requirements at any time.',
      time: now(),
    },
  ]);
  const [input, setInput] = useState('');
  const [thinking, setThinking] = useState(false);
  const [thinkingMsg, setThinkingMsg] = useState('Analysing…');
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, thinking]);

  const THINKING_CYCLE = [
    'Analysing URS document…',
    'Checking regulatory compliance…',
    'Generating findings…',
  ];

  const sendMessage = async (text) => {
    if (!text.trim() || thinking) return;
    const userMsg = { role: 'user', text: text.trim(), time: now() };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setThinking(true);

    let i = 0;
    setThinkingMsg(THINKING_CYCLE[0]);
    const cycle = setInterval(() => {
      i = (i + 1) % THINKING_CYCLE.length;
      setThinkingMsg(THINKING_CYCLE[i]);
    }, 1800);

    try {
      const response = await onSendMessage(text.trim());
      clearInterval(cycle);
      setThinking(false);
      setMessages((prev) => [
        ...prev,
        { role: 'ai', text: response || 'Analysis complete.', time: now() },
      ]);
    } catch (err) {
      clearInterval(cycle);
      setThinking(false);
      setMessages((prev) => [
        ...prev,
        {
          role: 'ai',
          text: `⚠️ Error: ${err.message || 'The validation service returned an error. Please try again.'}`,
          time: now(),
        },
      ]);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage(input); }
  };

  const copyToClipboard = (text) => navigator.clipboard.writeText(text).catch(() => {});

  return (
    <div className="ci-card">
      <div className="ci-header">
        <h2>CSV Validation Assistant</h2>
        <p>Ask about compliance requirements or request test script generation</p>
      </div>

      <div className="ci-messages">
        {messages.map((msg, idx) => (
          <div key={idx} className={`ci-msg ci-msg--${msg.role}`}>
            {msg.role === 'ai' && (
              <div className="ci-meta">
                <span className="ci-label">CSV Validation Assistant</span>
                <span className="ci-time">{msg.time}</span>
                <button className="ci-copy" onClick={() => copyToClipboard(msg.text)}>
                  Copy
                </button>
              </div>
            )}
            <div className="ci-bubble">
              {msg.role === 'ai' ? (
                <ReactMarkdown>{msg.text}</ReactMarkdown>
              ) : (
                msg.text
              )}
            </div>
            {msg.role === 'user' && (
              <span className="ci-time" style={{ marginTop: 3 }}>{msg.time}</span>
            )}
          </div>
        ))}

        {thinking && (
          <div className="ci-msg ci-msg--ai">
            <div className="ci-meta">
              <span className="ci-label">CSV Validation Assistant</span>
            </div>
            <div className="ci-typing">
              <div className="ci-dots">
                <div className="ci-dot" />
                <div className="ci-dot" />
                <div className="ci-dot" />
              </div>
              <span className="ci-typing-msg">{thinkingMsg}</span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Suggestion chips */}
      <div className="ci-suggestions">
        {SUGGESTIONS.map((s) => (
          <button
            key={s}
            className="ci-chip"
            onClick={() => sendMessage(s)}
            disabled={disabled || thinking}
          >
            {s}
          </button>
        ))}
      </div>

      {/* Input row */}
      <div className="ci-input-row">
        <input
          className="ci-input"
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Ask about compliance requirements…"
          disabled={disabled || thinking}
        />
        <button
          className="ci-send-btn"
          onClick={() => sendMessage(input)}
          disabled={disabled || thinking || !input.trim()}
        >
          Send
        </button>
      </div>
    </div>
  );
}

export default ChatInterface;
