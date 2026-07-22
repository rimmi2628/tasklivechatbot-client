'use client';

import { useState } from 'react';


export default function Avatar({ src, name = '', size = 'md' }) {
  const [failed, setFailed] = useState(false);
  const className = `avatar ${size === 'sm' ? 'sm' : ''}`;

  const initials = name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('');

  if (!src || failed) {
    return (
      <div className={`${className} avatar-fallback`} aria-hidden="true">
        {initials || '?'}
      </div>
    );
  }

  return (
    // Plain <img>: these are third-party URLs and the optimizer adds no value here.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      className={className}
      src={src}
      alt={name}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
    />
  );
}
