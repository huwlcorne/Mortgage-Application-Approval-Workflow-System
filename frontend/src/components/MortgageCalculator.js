import React, { useState, useEffect } from 'react';

const MortgageCalculator = () => {
  const [inputs, setInputs] = useState({
    loanAmount: 300000,
    interestRate: 6.5,
    loanTerm: 30,
    propertyTax: 3000,
    homeInsurance: 1200,
    pmi: 0,
    downPayment: 60000
  });

  const [results, setResults] = useState({});

  const calculatePayment = () => {
    const principal = inputs.loanAmount - inputs.downPayment;
    const monthlyRate = inputs.interestRate / 100 / 12;
    const numPayments = inputs.loanTerm * 12;
    
    if (monthlyRate === 0) {
      const monthlyPI = principal / numPayments;
      const monthlyTaxes = inputs.propertyTax / 12;
      const monthlyInsurance = inputs.homeInsurance / 12;
      const monthlyPMI = inputs.pmi / 12;
      const totalMonthly = monthlyPI + monthlyTaxes + monthlyInsurance + monthlyPMI;
      const totalInterest = 0;
      
      return {
        monthlyPI: monthlyPI,
        monthlyTotal: totalMonthly,
        totalInterest: totalInterest,
        monthlyTaxes: monthlyTaxes,
        monthlyInsurance: monthlyInsurance,
        monthlyPMI: monthlyPMI,
        totalPayments: totalMonthly * numPayments
      };
    }
    
    const monthlyPI = principal * (monthlyRate * Math.pow(1 + monthlyRate, numPayments)) / 
                     (Math.pow(1 + monthlyRate, numPayments) - 1);
    
    const monthlyTaxes = inputs.propertyTax / 12;
    const monthlyInsurance = inputs.homeInsurance / 12;
    const monthlyPMI = inputs.pmi / 12;
    
    const totalMonthly = monthlyPI + monthlyTaxes + monthlyInsurance + monthlyPMI;
    const totalInterest = (monthlyPI * numPayments) - principal;
    const totalPayments = totalMonthly * numPayments;
    
    return {
      monthlyPI: monthlyPI,
      monthlyTotal: totalMonthly,
      totalInterest: totalInterest,
      monthlyTaxes: monthlyTaxes,
      monthlyInsurance: monthlyInsurance,
      monthlyPMI: monthlyPMI,
      totalPayments: totalPayments
    };
  };

  useEffect(() => {
    const calculatedResults = calculatePayment();
    setResults(calculatedResults);
  }, [inputs]);

  const handleInputChange = (field, value) => {
    setInputs(prev => ({
      ...prev,
      [field]: parseFloat(value) || 0
    }));
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const getPaymentPercentage = (amount) => {
    if (!results.monthlyTotal) return 0;
    return (amount / results.monthlyTotal) * 100;
  };

  return (
    <div className="calculator-container">
      <div className="calculator-header">
        <h2>Mortgage Payment Calculator</h2>
        <p>Calculate your monthly mortgage payment including taxes, insurance, and PMI</p>
      </div>

      <div className="calculator-content">
        <div className="calculator-inputs">
          <div className="input-group">
            <label>Home Price</label>
            <div className="input-wrapper">
              <span className="currency-symbol">$</span>
              <input
                type="number"
                value={inputs.loanAmount}
                onChange={(e) => handleInputChange('loanAmount', e.target.value)}
              />
            </div>
          </div>

          <div className="input-group">
            <label>Down Payment</label>
            <div className="input-wrapper">
              <span className="currency-symbol">$</span>
              <input
                type="number"
                value={inputs.downPayment}
                onChange={(e) => handleInputChange('downPayment', e.target.value)}
              />
            </div>
            <div className="down-payment-percentage">
              {((inputs.downPayment / inputs.loanAmount) * 100).toFixed(1)}% down
            </div>
          </div>

          <div className="input-group">
            <label>Interest Rate</label>
            <div className="input-wrapper">
              <input
                type="number"
                step="0.01"
                value={inputs.interestRate}
                onChange={(e) => handleInputChange('interestRate', e.target.value)}
              />
              <span className="percentage-symbol">%</span>
            </div>
          </div>

          <div className="input-group">
            <label>Loan Term</label>
            <select
              value={inputs.loanTerm}
              onChange={(e) => handleInputChange('loanTerm', e.target.value)}
            >
              <option value={15}>15 years</option>
              <option value={20}>20 years</option>
              <option value={25}>25 years</option>
              <option value={30}>30 years</option>
            </select>
          </div>

          <div className="input-group">
            <label>Annual Property Tax</label>
            <div className="input-wrapper">
              <span className="currency-symbol">$</span>
              <input
                type="number"
                value={inputs.propertyTax}
                onChange={(e) => handleInputChange('propertyTax', e.target.value)}
              />
            </div>
          </div>

          <div className="input-group">
            <label>Annual Home Insurance</label>
            <div className="input-wrapper">
              <span className="currency-symbol">$</span>
              <input
                type="number"
                value={inputs.homeInsurance}
                onChange={(e) => handleInputChange('homeInsurance', e.target.value)}
              />
            </div>
          </div>

          <div className="input-group">
            <label>Annual PMI (if applicable)</label>
            <div className="input-wrapper">
              <span className="currency-symbol">$</span>
              <input
                type="number"
                value={inputs.pmi}
                onChange={(e) => handleInputChange('pmi', e.target.value)}
              />
            </div>
            <small>Private Mortgage Insurance - typically 0.5-1% of loan amount</small>
          </div>
        </div>

        <div className="calculator-results">
          <div className="monthly-payment-result">
            <h2>{formatCurrency(results.monthlyTotal)}<span>/month</span></h2>
            <p>Total monthly payment</p>
          </div>

          <div className="payment-breakdown">
            <h3>Payment Breakdown</h3>
            <div className="breakdown-chart">
              <div 
                className="payment-slice pi" 
                style={{height: `${getPaymentPercentage(results.monthlyPI)}%`}}
              >
                <span>Principal & Interest</span>
                <span>{formatCurrency(results.monthlyPI)}</span>
              </div>
              <div 
                className="payment-slice taxes" 
                style={{height: `${getPaymentPercentage(results.monthlyTaxes)}%`}}
              >
                <span>Property Taxes</span>
                <span>{formatCurrency(results.monthlyTaxes)}</span>
              </div>
              <div 
                className="payment-slice insurance" 
                style={{height: `${getPaymentPercentage(results.monthlyInsurance)}%`}}
              >
                <span>Home Insurance</span>
                <span>{formatCurrency(results.monthlyInsurance)}</span>
              </div>
              {results.monthlyPMI > 0 && (
                <div 
                  className="payment-slice pmi" 
                  style={{height: `${getPaymentPercentage(results.monthlyPMI)}%`}}
                >
                  <span>PMI</span>
                  <span>{formatCurrency(results.monthlyPMI)}</span>
                </div>
              )}
            </div>
          </div>

          <div className="loan-summary">
            <h3>Loan Summary</h3>
            <div className="summary-item">
              <span>Loan Amount:</span>
              <span>{formatCurrency(inputs.loanAmount - inputs.downPayment)}</span>
            </div>
            <div className="summary-item">
              <span>Total Interest:</span>
              <span>{formatCurrency(results.totalInterest)}</span>
            </div>
            <div className="summary-item">
              <span>Total Payments:</span>
              <span>{formatCurrency(results.totalPayments)}</span>
            </div>
            <div className="summary-item">
              <span>Payoff Date:</span>
              <span>{new Date(Date.now() + inputs.loanTerm * 365 * 24 * 60 * 60 * 1000).toLocaleDateString()}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MortgageCalculator;