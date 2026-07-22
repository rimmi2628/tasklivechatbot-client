'use client';

import { useEffect, useRef } from 'react';
import Avatar from './Avatar.jsx';

function formatTime(isoString) {
  return new Date(isoString).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

export default function MessageList({ messages, currentUserId }) {
  const scrollRef = useRef(null);
  const pinnedToBottom = useRef(true);

  // Only auto-scroll when the user is already near the bottom, so reading
  // history is not interrupted by incoming messages.
  const handleScroll = () => {
    const element = scrollRef.current;
    if (!element) return;
    const distanceFromBottom = element.scrollHeight - element.scrollTop - element.clientHeight;
    pinnedToBottom.current = distanceFromBottom < 120;
  };

  useEffect(() => {
    const element = scrollRef.current;
    if (element && pinnedToBottom.current) {
      element.scrollTop = element.scrollHeight;
    }
  }, [messages]);

  if (messages.length === 0) {
    return (
      <div className="messages" ref={scrollRef}>
        <div className="empty-state">
          No messages yet. Say hello — everyone in the room sees it instantly.
        </div>
      </div>
    );
  }

  return (
    <div className="messages" ref={scrollRef} onScroll={handleScroll}>
      {messages.map((message) => {
        const isOwn = message.userId === currentUserId;
        return (
          <div key={message.id} className={`message-row ${isOwn ? 'own' : ''}`}>
            <Avatar src={message.picture} name={message.name} size="sm" />
            <div className="message-body">
              <div className="message-head">
                <span className="message-author">{isOwn ? 'You' : message.name}</span>
                <span className="message-time">{formatTime(message.createdAt)}</span>
              </div>
              <div className="bubble">{message.text}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
