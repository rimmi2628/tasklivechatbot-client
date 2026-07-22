'use client';

import { Fragment } from 'react';


function renderInline(text) {
  return text.split(/(\*\*[^*]+\*\*)/g).map((part, index) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return <strong key={index}>{part.slice(2, -2)}</strong>;
    }
    return <Fragment key={index}>{part}</Fragment>;
  });
}

export default function MarkdownLite({ text }) {
  const lines = text.split('\n');
  const blocks = [];
  let bullets = [];

  const flushBullets = () => {
    if (bullets.length === 0) return;
    blocks.push(
      <ul key={`ul-${blocks.length}`}>
        {bullets.map((bullet, index) => (
          <li key={index}>{renderInline(bullet)}</li>
        ))}
      </ul>
    );
    bullets = [];
  };

  lines.forEach((line) => {
    const trimmed = line.trim();

    if (/^[-*•]\s+/.test(trimmed)) {
      bullets.push(trimmed.replace(/^[-*•]\s+/, ''));
      return;
    }

    flushBullets();
    if (trimmed) {
      blocks.push(<p key={`p-${blocks.length}`}>{renderInline(trimmed)}</p>);
    }
  });

  flushBullets();
  return <>{blocks}</>;
}
