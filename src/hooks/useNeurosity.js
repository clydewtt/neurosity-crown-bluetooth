import { useState, useEffect } from 'react';
import { Neurosity, STREAMING_MODE, WebBluetoothTransport } from '@neurosity/sdk';

export const useNeurosity = () => {
  const [neurosity, setNeurosity] = useState(null);
  const [status, setStatus] = useState('disconnected');
  const [user, setUser] = useState(null);
  const [error, setError] = useState(null);
  const [connectionState, setConnectionState] = useState(null);
  const [selectedDevice, setSelectedDevice] = useState(null);

  useEffect(() => {
    const transport = new WebBluetoothTransport({
      autoConnect: false // Chrome requires manual user gesture
    });

    const device = new Neurosity({
      deviceId: "",
      streamingMode: STREAMING_MODE.BLUETOOTH_WITH_WIFI_FALLBACK,
      transport
    });

    const { bluetooth } = device;

bluetooth.connection().subscribe((connection) => {
  console.log(`Bluetooth connected is ${connection}`);
});

    setNeurosity(device);

    // Listen to auth state changes
    const authStateSub = device.onAuthStateChanged().subscribe((authUser) => {
      if (authUser) {
        console.log('✅ User already authenticated:', authUser.email);
        // Try to get user info if already authenticated
        device.getInfo()
          .then((userInfo) => {
            console.log('👤 User Info:', userInfo);
            setUser(userInfo);
            setStatus('connected');
          })
          .catch((err) => {
            console.log('⚠️ Could not get user info:', err);
          });
      } else {
        console.log('🔓 User not authenticated');
        setUser(null);
        setStatus('disconnected');
      }
    });

    // Listen to streaming state changes
    const streamingStateSub = device.streamingState().subscribe((state) => {
      console.log('📡 Streaming State Changed:', state);
      console.log('🔌 Connected:', state.connected);
      console.log('📶 Active Mode:', state.activeMode);
      console.log('⚙️ Streaming Mode:', state.streamingMode);
      
      const isBluetooth = state.activeMode === 'bluetooth';
      console.log('✅ Bluetooth Status:', isBluetooth ? '🔵 USING BLUETOOTH' : '❌ Not using Bluetooth');
      
      if (isBluetooth) {
        console.log('🎯 CONFIRMED: Using Bluetooth connection');
      } else {
        console.log('⚠️ Current streaming mode:', state.activeMode);
      }
    });

    // Listen to Bluetooth connection state changes if available
    if (device.bluetooth) {
      const btConnectionSub = device.bluetooth.connection().subscribe((btState) => {
        console.log('🔵 Bluetooth Connection State:', btState);
        setConnectionState({ transport: 'bluetooth', state: btState });
      });

      return () => {
        authStateSub.unsubscribe();
        streamingStateSub.unsubscribe();
        btConnectionSub.unsubscribe();
        if (device) {
          device.disconnect();
        }
      };
    }

    return () => {
      authStateSub.unsubscribe();
      streamingStateSub.unsubscribe();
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
      console.log('🔐 Attempting to login...');
      
      await neurosity.login({ email, password });
      
      const userInfo = await neurosity.getInfo();
      setUser(userInfo);
      setStatus('connected');
      
      console.log('✅ Login successful');
      console.log('👤 User Info:', userInfo);
      
      // Check if we need to wait for streaming state
      // The streamingState will be logged by the subscription above
    } catch (err) {
      // Handle "already logged in" error gracefully
      if (err.message && err.message.includes('Already logged in')) {
        console.log('ℹ️ Already logged in, fetching user info...');
        try {
          const userInfo = await neurosity.getInfo();
          setUser(userInfo);
          setStatus('connected');
          console.log('✅ Already authenticated, user info:', userInfo);
        } catch (getInfoErr) {
          setError(getInfoErr.message);
          setStatus('error');
          console.error('❌ Failed to get user info:', getInfoErr);
        }
      } else {
        setError(err.message);
        setStatus('error');
        console.error('❌ Login error:', err);
      }
    }
  };

  const logout = async () => {
    if (!neurosity) return;
    
    try {
      await neurosity.logout();
      setUser(null);
      setStatus('disconnected');
      console.log('👋 Logged out successfully');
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
    connectionState,
    selectedDevice,
    login,
    logout
  };
};
