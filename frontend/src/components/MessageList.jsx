import React, { useRef, useEffect } from 'react';

const MessageList = ({ messages }) => {
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  return (
    <div className="message-list-container">
      {messages.length === 0 ? (
        <div style={{ textAlign: 'center', color: '#94a3b8', marginTop: '2rem' }}>
          It's quiet here. Say hello!
        </div>
      ) : (
        messages.map((msg, index) => (
          <div key={index} className="message-item">
            <div className="message-meta">
              <span className="message-author">{msg.username}</span>
              <span className="message-time">{msg.timestamp.split(' ')[1]}</span>
            </div>
            <div className="message-bubble">
              {msg.message}
            </div>
          </div>
        ))
      )}
      <div ref={messagesEndRef} />
    </div>
  );
};

export default MessageList;
