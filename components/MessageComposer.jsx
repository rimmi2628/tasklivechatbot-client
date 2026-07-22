'use client';

import { useEffect, useRef, useState } from 'react';

const TYPING_DEBOUNCE_MS = 1500;

export default function MessageComposer({
  onSend,
  onTyping,
  disabled,
  suggestions,
  onUseSuggestion,
}) {
  const [text, setText] = useState('');
  const [sending, setSending] = useState(false);
  const [error, setError] = useState(null);
  const textareaRef = useRef(null);
  const typingTimer = useRef(null);
  const isTyping = useRef(false);

  // Grow the textarea with its content, up to the CSS max-height.
  useEffect(() => {
    const element = textareaRef.current;
    if (!element) return;
    element.style.height = 'auto';
    element.style.height = `${Math.min(element.scrollHeight, 140)}px`;
  }, [text]);

  const stopTyping = () => {
    clearTimeout(typingTimer.current);
    if (isTyping.current) {
      isTyping.current = false;
      onTyping(false);
    }
  };

  useEffect(() => stopTyping, []); // eslint-disable-line react-hooks/exhaustive-deps

  const handleChange = (event) => {
    setText(event.target.value);
    if (error) setError(null);

    if (!isTyping.current && event.target.value.trim()) {
      isTyping.current = true;
      onTyping(true);
    }

    clearTimeout(typingTimer.current);
    typingTimer.current = setTimeout(stopTyping, TYPING_DEBOUNCE_MS);
  };

  const handleSubmit = async (event) => {
    event?.preventDefault();
    const trimmed = text.trim();
    if (!trimmed || sending) return;

    setSending(true);
    stopTyping();

    const result = await onSend(trimmed);
    setSending(false);

    if (result?.ok) {
      setText('');
      textareaRef.current?.focus();
    } else {
      setError(result?.error || 'Could not send message.');
    }
  };

  const handleKeyDown = (event) => {
    // Enter sends, Shift+Enter adds a newline.
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      handleSubmit();
    }
  };

  const applySuggestion = (suggestion) => {
    setText(suggestion);
    onUseSuggestion();
    textareaRef.current?.focus();
  };

  return (
    <>
      {suggestions.length > 0 ? (
        <div className="suggestions">
          {suggestions.map((suggestion, index) => (
            <button
              key={index}
              type="button"
              className="suggestion-chip"
              onClick={() => applySuggestion(suggestion)}
            >
              {suggestion}
            </button>
          ))}
        </div>
      ) : null}

      {error ? (
        <div className="notice error">
          <span>{error}</span>
          <button type="button" onClick={() => setError(null)} aria-label="Dismiss">
            ×
          </button>
        </div>
      ) : null}

      <form className="composer" onSubmit={handleSubmit}>
        <textarea
          ref={textareaRef}
          value={text}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          placeholder={disabled ? 'Connecting…' : 'Type a message… (Enter to send)'}
          rows={1}
          maxLength={1000}
          disabled={disabled}
        />
        <button type="submit" className="send-button" disabled={disabled || !text.trim() || sending}>
          {sending ? <span className="spinner" /> : 'Send'}
        </button>
      </form>
    </>
  );
}
