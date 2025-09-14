import React, { useState, useEffect } from 'react';

const LiveRates = () => {
  const [rates, setRates] = useState({
    thirtyYear: (6.25 + Math.random() * 0.5).toFixed(3),
    fifteenYear: (5.85 + Math.random() * 0.3).toFixed(3),
    fiveOneArm: (5.95 + Math.random() * 0.4).toFixed(3)
  });

  const [lastUpdated, setLastUpdated] = useState(new Date());

  // Simulate rate updates every 30 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setRates({
        thirtyYear: (6.25 + Math.random() * 0.5).toFixed(3),
        fifteenYear: (5.85 + Math.random() * 0.3).toFixed(3),
        fiveOneArm: (5.95 + Math.random() * 0.4).toFixed(3)
      });
      setLastUpdated(new Date());
    }, 30000);

    return () => clearInterval(interval);
  }, []);

  const formatTime = (date) => {
    return date.toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit',
      hour12: true 
    });
  };

  return (
    <div className="live-rates">
      <div className="rates-header">
        <h3>Today's Mortgage Rates</h3>
        <div className="last-updated">
          <span className="live-indicator">●</span>
          Updated {formatTime(lastUpdated)}
        </div>
      </div>
      
      <div className="rates-grid">
        <div className="rate-item">
          <div className="rate-info">
            <span className="rate-term">30-Year Fixed</span>
            <span className="rate-description">Most popular</span>
          </div>
          <div className="rate-value">
            <span className="rate-number">{rates.thirtyYear}%</span>
            <span className="rate-label">APR</span>
          </div>
        </div>
        
        <div className="rate-item">
          <div className="rate-info">
            <span className="rate-term">15-Year Fixed</span>
            <span className="rate-description">Lower interest</span>
          </div>
          <div className="rate-value">
            <span className="rate-number">{rates.fifteenYear}%</span>
            <span className="rate-label">APR</span>
          </div>
        </div>
        
        <div className="rate-item">
          <div className="rate-info">
            <span className="rate-term">5/1 ARM</span>
            <span className="rate-description">Adjustable rate</span>
          </div>
          <div className="rate-value">
            <span className="rate-number">{rates.fiveOneArm}%</span>
            <span className="rate-label">APR</span>
          </div>
        </div>
      </div>
      
      <div className="rates-footer">
        <small>*Rates updated daily. Subject to change based on credit score and other factors.</small>
        <button className="btn-secondary btn-small">
          View All Rates
        </button>
      </div>
    </div>
  );
};

export default LiveRates;