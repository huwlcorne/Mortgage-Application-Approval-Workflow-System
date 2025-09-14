import React, { useState, useEffect } from 'react';

const QuickPreQual = () => {
  const [responses, setResponses] = useState({
    annualIncome: '',
    monthlyDebt: '',
    creditScore: '',
    downPayment: ''
  });

  const [results, setResults] = useState(null);
  const [isCalculating, setIsCalculating] = useState(false);

  const calculatePreQual = () => {
    const income = parseInt(responses.annualIncome);
    const monthlyIncome = income / 12;
    const monthlyDebt = parseInt(responses.monthlyDebt);
    const debtToIncomeRatio = monthlyDebt / monthlyIncome;
    const creditScore = parseInt(responses.creditScore);
    const downPayment = parseInt(responses.downPayment) || 0;
    
    // Simple pre-qualification logic
    let maxLoanAmount = 0;
    let qualificationStatus = '';
    let statusColor = '';
    
    if (creditScore >= 740 && debtToIncomeRatio <= 0.28) {
      maxLoanAmount = income * 5; // Very qualified
      qualificationStatus = 'Excellent';
      statusColor = 'excellent';
    } else if (creditScore >= 680 && debtToIncomeRatio <= 0.36) {
      maxLoanAmount = income * 4;
      qualificationStatus = 'Good';
      statusColor = 'good';
    } else if (creditScore >= 620 && debtToIncomeRatio <= 0.43) {
      maxLoanAmount = income * 3;
      qualificationStatus = 'Fair';
      statusColor = 'fair';
    } else {
      maxLoanAmount = income * 2;
      qualificationStatus = 'Limited';
      statusColor = 'limited';
    }
    
    const maxHomePrice = maxLoanAmount + downPayment;
    
    return { 
      maxHomePrice, 
      maxLoanAmount, 
      qualificationStatus, 
      statusColor,
      debtToIncomeRatio: (debtToIncomeRatio * 100).toFixed(1),
      monthlyIncome: monthlyIncome.toFixed(0)
    };
  };

  const handleInputChange = (field, value) => {
    setResponses(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleCalculate = () => {
    if (!responses.annualIncome || !responses.monthlyDebt || !responses.creditScore) {
      return;
    }
    
    setIsCalculating(true);
    
    // Simulate calculation delay
    setTimeout(() => {
      const calculatedResults = calculatePreQual();
      setResults(calculatedResults);
      setIsCalculating(false);
    }, 1000);
  };

  const isFormValid = responses.annualIncome && responses.monthlyDebt && responses.creditScore;

  return (
    <div className="prequal-container">
      <div className="prequal-header">
        <h2>Quick Pre-Qualification</h2>
        <p>Get instant results in 30 seconds</p>
      </div>

      <div className="prequal-content">
        <div className="prequal-questions">
          <div className="question-group">
            <label>Annual Income</label>
            <div className="input-wrapper">
              <span className="currency-symbol">$</span>
              <input
                type="number"
                placeholder="75,000"
                value={responses.annualIncome}
                onChange={(e) => handleInputChange('annualIncome', e.target.value)}
              />
            </div>
          </div>

          <div className="question-group">
            <label>Monthly Debt Payments</label>
            <div className="input-wrapper">
              <span className="currency-symbol">$</span>
              <input
                type="number"
                placeholder="500"
                value={responses.monthlyDebt}
                onChange={(e) => handleInputChange('monthlyDebt', e.target.value)}
              />
            </div>
            <small>Car loans, credit cards, student loans</small>
          </div>

          <div className="question-group">
            <label>Credit Score Range</label>
            <select
              value={responses.creditScore}
              onChange={(e) => handleInputChange('creditScore', e.target.value)}
            >
              <option value="">Select your credit score</option>
              <option value="800">Excellent (750+)</option>
              <option value="720">Good (680-749)</option>
              <option value="650">Fair (620-679)</option>
              <option value="580">Poor (below 620)</option>
            </select>
          </div>

          <div className="question-group">
            <label>Available Down Payment</label>
            <div className="input-wrapper">
              <span className="currency-symbol">$</span>
              <input
                type="number"
                placeholder="50,000"
                value={responses.downPayment}
                onChange={(e) => handleInputChange('downPayment', e.target.value)}
              />
            </div>
            <small>Optional - leave blank if unsure</small>
          </div>

          <button 
            className="btn-primary btn-large"
            onClick={handleCalculate}
            disabled={!isFormValid || isCalculating}
          >
            {isCalculating ? 'Calculating...' : 'Get My Results'}
          </button>
        </div>

        {results && (
          <div className="prequal-results">
            <div className="result-card main-result">
              <h3>You may qualify for:</h3>
              <div className="big-number">
                ${results.maxHomePrice.toLocaleString()}
              </div>
              <p>Maximum home price</p>
            </div>

            <div className="result-details">
              <div className="detail-item">
                <span>Max Loan Amount:</span>
                <span>${results.maxLoanAmount.toLocaleString()}</span>
              </div>
              <div className="detail-item">
                <span>Qualification Status:</span>
                <span className={`status-badge status-${results.statusColor}`}>
                  {results.qualificationStatus}
                </span>
              </div>
              <div className="detail-item">
                <span>Debt-to-Income Ratio:</span>
                <span>{results.debtToIncomeRatio}%</span>
              </div>
              <div className="detail-item">
                <span>Monthly Income:</span>
                <span>${results.monthlyIncome}</span>
              </div>
            </div>

            <div className="result-actions">
              <button className="btn-primary btn-large">
                Start Full Application
              </button>
              <button className="btn-secondary">
                Calculate Monthly Payment
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default QuickPreQual;