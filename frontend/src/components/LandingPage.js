import React from 'react';
import LiveRates from './LiveRates';

const LandingPage = ({ onNavigate }) => {
  return (
    <div className="landing-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <div className="hero-text">
            <h1 className="hero-title">
              Get Your Dream Home Loan in 
              <span className="gradient-text"> 5 Days</span>
            </h1>
            <p className="hero-subtitle">
              AI-powered mortgage processing with 50% faster approvals
            </p>
            <div className="hero-buttons">
              <button 
                className="btn-primary btn-large"
                onClick={() => onNavigate('prequal')}
              >
                Get Pre-Qualified
              </button>
              <button 
                className="btn-secondary btn-large"
                onClick={() => onNavigate('calculator')}
              >
                Calculate Payment
              </button>
              <button 
                className="btn-secondary btn-large"
                onClick={() => onNavigate('form')}
              >
                Start Application
              </button>
            </div>
          </div>
          <div className="hero-visual">
            <LiveRates />
            <div className="floating-card delay-1">
              <div className="card-icon">⚡</div>
              <div className="card-text">Instant Processing</div>
            </div>
            <div className="floating-card delay-2">
              <div className="card-icon">📊</div>
              <div className="card-text">Real-time Analytics</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="container">
          <h2 className="section-title">Why Choose LoanFlow?</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">⚡</div>
              <h3>Instant Pre-approval</h3>
              <p>AI credit assessment in seconds</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">📄</div>
              <h3>Smart Document Processing</h3>
              <p>Upload docs, we handle the rest</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🎯</div>
              <h3>Automated Decisions</h3>
              <p>Get approved automatically</p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section">
        <div className="container">
          <div className="stats-grid">
            <div className="stat-item">
              <div className="stat-number gradient-text">50%</div>
              <div className="stat-label">Faster Approvals</div>
            </div>
            <div className="stat-item">
              <div className="stat-number gradient-text">95%</div>
              <div className="stat-label">Success Rate</div>
            </div>
            <div className="stat-item">
              <div className="stat-number gradient-text">10,000+</div>
              <div className="stat-label">Happy Customers</div>
            </div>
            <div className="stat-item">
              <div className="stat-number gradient-text">24/7</div>
              <div className="stat-label">Support</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;