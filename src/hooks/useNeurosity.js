import { useState, useEffect } from 'react';
import { Neurosity } from '@neurosity/sdk';

export const useNeurosity = () => {
  const [neurosity, setNeurosity] = useState(null);
  const [status, setStatus] = useState('disconnected');
  const [user, setUser] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    const device = new Neurosity({
      autoSelectDevice: true
    });
    setNeurosity(device);

    return () => {
      if (device) {
        device.disconnect();
      }
    };
  }, []);

  const login = async (email, password) => {
    if (!neurosity) return;
    
    try {
      setError(null);
      setStatus('connecting');
      await neurosity.login({ email, password });
      const userInfo = await neurosity.getInfo();
      setUser(userInfo);
      setStatus('connected');
    } catch (err) {
      setError(err.message);
      setStatus('error');
      console.error('Login error:', err);
    }
  };

  const logout = async () => {
    if (!neurosity) return;
    
    try {
      await neurosity.logout();
      setUser(null);
      setStatus('disconnected');
    } catch (err) {
      setError(err.message);
      console.error('Logout error:', err);
    }
  };

  return {
    neurosity,
    status,
    user,
    error,
    login,
    logout
  };
};
