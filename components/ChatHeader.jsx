'use client';

import Avatar from './Avatar.jsx';

const STATUS_LABEL = {
  connected: 'Live',
  connecting: 'Connecting…',
  reconnecting: 'Reconnecting…',
  disconnected: 'Offline',
  error: 'Connection error',
};

export default function ChatHeader({ user, presence, connection, onSignOut }) {
  return (
    <header className="header">
      <Avatar src={user.picture} name={user.name} />

      <div className="header-identity">
        <div className="header-name">
          {user.name}
          {user.isPremium ? <span className="badge">⭐ PREMIUM</span> : null}
        </div>
        <div className="header-meta">
          <span className={`status-dot ${connection.status}`} />
          <span>{STATUS_LABEL[connection.status] || connection.status}</span>
          <span className="presence-text">
            · {presence.count} {presence.count === 1 ? 'person' : 'people'} online
          </span>
        </div>
      </div>

      <button type="button" className="ghost-button" onClick={onSignOut}>
        Sign out
      </button>
    </header>
  );
}
