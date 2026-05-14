import React, { useState } from 'react';

const MessageInput = ({ onSendMessage }) => {
  const [username, setUsername] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const trimmedUser = username.trim();
    const trimmedMessage = message.trim();
    
    if (!trimmedUser || !trimmedMessage) {
      return;
    }
    
    setIsSubmitting(true);
    try {
      await onSendMessage(trimmedUser, trimmedMessage);
      setMessage('');
    } catch (error) {
      console.error("Failed to send message", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="chat-input-area">
      <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '10px' }}>
        <input
          type="text"
          className="custom-input"
          style={{ width: '120px' }}
          placeholder="Name"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          disabled={isSubmitting}
          required
        />
        <input
          type="text"
          className="custom-input"
          style={{ flex: 1 }}
          placeholder="Type a message..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          disabled={isSubmitting}
          required
          autoComplete="off"
        />
        <button 
          type="submit" 
          className="send-button"
          disabled={isSubmitting || !username.trim() || !message.trim()}
        >
          {isSubmitting ? '...' : 'Send'}
        </button>
      </form>
    </div>
  );
};

export default MessageInput;
