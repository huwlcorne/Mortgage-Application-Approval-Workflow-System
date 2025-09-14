import React, { useState } from 'react';
import LandingPage from './components/LandingPage';
import ApplicationForm from './components/ApplicationForm';
import Dashboard from './components/Dashboard';
import QuickPreQual from './components/QuickPreQual';
import MortgageCalculator from './components/MortgageCalculator';
import './App.css';

function App() {
  const [currentView, setCurrentView] = useState('home');

  const handleNavigate = (view) => {
    setCurrentView(view);
  };

  return (
    <div className="App">
      <header className="app-header">
        <h1>LoanFlow</h1>
        <nav>
          <button 
            className={currentView === 'home' ? 'active' : ''}
            onClick={() => setCurrentView('home')}
          >
            Home
          </button>
          <button 
            className={currentView === 'prequal' ? 'active' : ''}
            onClick={() => setCurrentView('prequal')}
          >
            Pre-Qualify
          </button>
          <button 
            className={currentView === 'calculator' ? 'active' : ''}
            onClick={() => setCurrentView('calculator')}
          >
            Calculator
          </button>
          <button 
            className={currentView === 'form' ? 'active' : ''}
            onClick={() => setCurrentView('form')}
          >
            Apply
          </button>
          <button 
            className={currentView === 'dashboard' ? 'active' : ''}
            onClick={() => setCurrentView('dashboard')}
          >
            Dashboard
          </button>
        </nav>
      </header>
      
      <main className="app-main">
        {currentView === 'home' ? (
          <LandingPage onNavigate={handleNavigate} />
        ) : currentView === 'prequal' ? (
          <QuickPreQual />
        ) : currentView === 'calculator' ? (
          <MortgageCalculator />
        ) : currentView === 'form' ? (
          <ApplicationForm onSuccess={() => setCurrentView('dashboard')} />
        ) : (
          <Dashboard />
        )}
      </main>
    </div>
  );
}

export default App;