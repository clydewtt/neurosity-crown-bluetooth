import { useState } from 'react';
import './Connection.css';

export const Connection = ({ status, error, onLogin, onLogout, user }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onLogin(email, password);
  };

  if (status === 'connected' && user) {
    return (
      <div className="connection-panel">
        <div className="connection-status connected">
          <span className="status-indicator"></span>
          Connected to {user.deviceNickname || 'Crown'}
        </div>
        <button onClick={onLogout} className="btn btn-secondary">
          Disconnect
        </button>
      </div>
    );
  }

  return (
    <div className="connection-panel">
      <h2>Connect to Neurosity Crown</h2>
      {error && <div className="error-message">{error}</div>}
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="your@email.com"
            required
            disabled={status === 'connecting'}
          />
        </div>
        <div className="form-group">
          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            required
            disabled={status === 'connecting'}
          />
        </div>
        <button 
          type="submit" 
          className="btn btn-primary"
          disabled={status === 'connecting'}
        >
          {status === 'connecting' ? 'Connecting...' : 'Connect'}
        </button>
      </form>
    </div>
  );
};
