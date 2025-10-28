import { useState, useEffect } from 'react';
import './BrainData.css';

export const BrainData = ({ neurosity, isConnected }) => {
  const [calm, setCalm] = useState(null);
  const [focus, setFocus] = useState(null);
  const [kinesis, setKinesis] = useState(null);
  const [signalQuality, setSignalQuality] = useState([]);

  useEffect(() => {
    if (!neurosity || !isConnected) {
      return;
    }

    console.log('🎧 Starting brain data streaming...');
    
    // Check streaming state and log streaming info
    const streamingStateSub = neurosity.streamingState().subscribe((state) => {
      const isBluetooth = state.activeMode === 'bluetooth';
      console.log('📡 Streaming via:', isBluetooth ? '✅ BLUETOOTH' : state.activeMode);
      console.log('🔄 Streaming State:', {
        connected: state.connected,
        activeMode: state.activeMode,
        streamingMode: state.streamingMode
      });
    });

    // Subscribe to calm metric
    const calmSubscription = neurosity.calm().subscribe((calmData) => {
      setCalm(calmData.probability);
    });

    // Subscribe to focus metric
    const focusSubscription = neurosity.focus().subscribe((focusData) => {
      setFocus(focusData.probability);
    });

    // Subscribe to kinesis (motor imagery)
    const kinesisSubscription = neurosity.kinesis('leftArm').subscribe((kinesisData) => {
      setKinesis(kinesisData.probability);
    });

    // Subscribe to signal quality
    const signalQualitySubscription = neurosity.signalQuality().subscribe((quality) => {
      setSignalQuality(quality);
      
      // Log signal quality periodically
      const qualityValues = Object.values(quality || {});
      const avgQuality = qualityValues.length > 0
        ? qualityValues.reduce((sum, ch) => sum + ch.standardDeviation, 0) / qualityValues.length
        : 0;
      
      // console.log('📊 Signal Quality Update:', {
      //   channels: qualityValues.length,
      //   avgQuality: avgQuality.toFixed(2)
      // });
    });

    console.log('✅ Brain data subscriptions active');

    return () => {
      console.log('🛑 Stopping brain data streaming...');
      streamingStateSub.unsubscribe();
      calmSubscription.unsubscribe();
      focusSubscription.unsubscribe();
      kinesisSubscription.unsubscribe();
      signalQualitySubscription.unsubscribe();
    };
  }, [neurosity, isConnected]);

  if (!isConnected) {
    return (
      <div className="brain-data">
        <p className="no-data">Connect to your Crown to see brain data</p>
      </div>
    );
  }

  const getQualityLevel = (quality) => {
    if (!quality || typeof quality !== 'object') return 'unknown';
    const channels = Object.values(quality);
    if (channels.length === 0) return 'unknown';
    const avgQuality = channels.reduce((sum, ch) => sum + ch.standardDeviation, 0) / channels.length;
    if (avgQuality < 10) return 'excellent';
    if (avgQuality < 20) return 'good';
    if (avgQuality < 30) return 'fair';
    return 'poor';
  };

  const getBarWidth = (value) => {
    return value ? `${Math.round(value * 100)}%` : '0%';
  };

  return (
    <div className="brain-data">
      <h2>Brain Metrics</h2>
      
      <div className="metric-card">
        <div className="metric-header">
          <h3>Signal Quality</h3>
          <span className={`quality-badge ${getQualityLevel(signalQuality)}`}>
            {getQualityLevel(signalQuality)}
          </span>
        </div>
      </div>

      <div className="metric-card">
        <div className="metric-header">
          <h3>Calm</h3>
          <span className="metric-value">
            {calm ? `${Math.round(calm * 100)}%` : '--'}
          </span>
        </div>
        <div className="metric-bar">
          <div 
            className="metric-bar-fill calm-bar" 
            style={{ width: getBarWidth(calm) }}
          />
        </div>
      </div>

      <div className="metric-card">
        <div className="metric-header">
          <h3>Focus</h3>
          <span className="metric-value">
            {focus ? `${Math.round(focus * 100)}%` : '--'}
          </span>
        </div>
        <div className="metric-bar">
          <div 
            className="metric-bar-fill focus-bar" 
            style={{ width: getBarWidth(focus) }}
          />
        </div>
      </div>

      <div className="metric-card">
        <div className="metric-header">
          <h3>Kinesis (Left Arm)</h3>
          <span className="metric-value">
            {kinesis ? `${Math.round(kinesis * 100)}%` : '--'}
          </span>
        </div>
        <div className="metric-bar">
          <div 
            className="metric-bar-fill kinesis-bar" 
            style={{ width: getBarWidth(kinesis) }}
          />
        </div>
      </div>
    </div>
  );
};
