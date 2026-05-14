import React, { useState, useEffect } from 'react';
import MessageList from './MessageList';
import MessageInput from './MessageInput';
import { fetchMessages, sendMessage } from '../api';

const ChatBox = () => {
  const [messages, setMessages] = useState([]);
  const [error, setError] = useState(null);

  const loadMessages = async () => {
    try {
      const data = await fetchMessages();
      setMessages(data);
      setError(null);
    } catch (err) {
      setError('Connection issues. Attempting to reconnect...');
    }
  };

  useEffect(() => {
    loadMessages();

    const intervalId = setInterval(() => {
      loadMessages();
    }, 3000);

    return () => clearInterval(intervalId);
  }, []);

  const handleSendMessage = async (username, message) => {
    try {
      await sendMessage(username, message);
      await loadMessages();
    } catch (err) {
      setError('Could not send message. Please try again.');
      throw err;
    }
  };

  return (
    <div className="chat-card">
      <div className="chat-header">
        <h4>Team Chat</h4>
        <p>Real-time discussion board</p>
      </div>
      
      {error && (
        <div style={{ backgroundColor: '#fef2f2', color: '#991b1b', padding: '0.75rem 1.5rem', fontSize: '0.875rem', borderBottom: '1px solid #fee2e2' }}>
          {error}
        </div>
      )}
      
      <MessageList messages={messages} />
      <MessageInput onSendMessage={handleSendMessage} />
    </div>
  );
};

export default ChatBox;
