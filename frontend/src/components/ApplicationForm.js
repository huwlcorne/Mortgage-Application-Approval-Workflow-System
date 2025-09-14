import React, { useState } from 'react';

const ApplicationForm = ({ onSuccess }) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    personalInfo: {
      name: '',
      email: '',
      phone: '',
      ssn: ''
    },
    financialInfo: {
      income: '',
      employment: '',
      loanAmount: ''
    }
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const steps = [
    { number: 1, title: 'Personal Information' },
    { number: 2, title: 'Financial Information' },
    { number: 3, title: 'Review & Submit' }
  ];

  const validateStep = (step) => {
    const newErrors = {};
    
    if (step === 1) {
      if (!formData.personalInfo.name.trim()) newErrors.name = 'Name is required';
      if (!formData.personalInfo.email.trim()) newErrors.email = 'Email is required';
      else if (!/\S+@\S+\.\S+/.test(formData.personalInfo.email)) newErrors.email = 'Email is invalid';
      if (!formData.personalInfo.phone.trim()) newErrors.phone = 'Phone is required';
      if (!formData.personalInfo.ssn.trim()) newErrors.ssn = 'SSN is required';
      else if (!/^\d{3}-\d{2}-\d{4}$/.test(formData.personalInfo.ssn)) newErrors.ssn = 'SSN must be in format XXX-XX-XXXX';
    }
    
    if (step === 2) {
      if (!formData.financialInfo.income) newErrors.income = 'Annual income is required';
      else if (isNaN(formData.financialInfo.income) || formData.financialInfo.income <= 0) newErrors.income = 'Income must be a positive number';
      if (!formData.financialInfo.employment.trim()) newErrors.employment = 'Employment is required';
      if (!formData.financialInfo.loanAmount) newErrors.loanAmount = 'Loan amount is required';
      else if (isNaN(formData.financialInfo.loanAmount) || formData.financialInfo.loanAmount <= 0) newErrors.loanAmount = 'Loan amount must be a positive number';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (section, field, value) => {
    setFormData(prev => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: value
      }
    }));
    
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(prev => prev + 1);
    }
  };

  const handlePrevious = () => {
    setCurrentStep(prev => prev - 1);
  };

  const handleSubmit = async () => {
    if (!validateStep(1) || !validateStep(2)) {
      setCurrentStep(1);
      return;
    }

    setIsSubmitting(true);
    
    try {
      const response = await fetch('/api/applications', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setShowSuccess(true);
        setTimeout(() => {
          onSuccess();
        }, 2000);
      } else {
        console.error('Failed to submit application');
      }
    } catch (error) {
      console.error('Error submitting application:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  if (showSuccess) {
    return (
      <div className="form-container">
        <div className="success-message">
          <h2>Application Submitted Successfully!</h2>
          <p>Your mortgage application has been received and is being processed.</p>
          <p>Redirecting to dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="form-container">
      <div className="progress-bar">
        {steps.map((step) => (
          <div
            key={step.number}
            className={`progress-step ${currentStep > step.number ? 'completed' : ''} ${currentStep === step.number ? 'active' : ''}`}
          >
            <div className="progress-circle">{step.number}</div>
            <div>{step.title}</div>
          </div>
        ))}
      </div>

      {/* Step 1: Personal Information */}
      <div className={`form-step ${currentStep === 1 ? 'active' : ''}`}>
        <h2>Personal Information</h2>
        
        <div className="form-group">
          <label htmlFor="name">Full Name *</label>
          <input
            type="text"
            id="name"
            value={formData.personalInfo.name}
            onChange={(e) => handleInputChange('personalInfo', 'name', e.target.value)}
            className={errors.name ? 'error' : ''}
            placeholder="Enter your full name"
          />
          {errors.name && <div className="error-message">{errors.name}</div>}
        </div>

        <div className="form-group">
          <label htmlFor="email">Email Address *</label>
          <input
            type="email"
            id="email"
            value={formData.personalInfo.email}
            onChange={(e) => handleInputChange('personalInfo', 'email', e.target.value)}
            className={errors.email ? 'error' : ''}
            placeholder="Enter your email address"
          />
          {errors.email && <div className="error-message">{errors.email}</div>}
        </div>

        <div className="form-group">
          <label htmlFor="phone">Phone Number *</label>
          <input
            type="tel"
            id="phone"
            value={formData.personalInfo.phone}
            onChange={(e) => handleInputChange('personalInfo', 'phone', e.target.value)}
            className={errors.phone ? 'error' : ''}
            placeholder="Enter your phone number"
          />
          {errors.phone && <div className="error-message">{errors.phone}</div>}
        </div>

        <div className="form-group">
          <label htmlFor="ssn">Social Security Number *</label>
          <input
            type="text"
            id="ssn"
            value={formData.personalInfo.ssn}
            onChange={(e) => handleInputChange('personalInfo', 'ssn', e.target.value)}
            className={errors.ssn ? 'error' : ''}
            placeholder="XXX-XX-XXXX"
            maxLength="11"
          />
          {errors.ssn && <div className="error-message">{errors.ssn}</div>}
        </div>
      </div>

      {/* Step 2: Financial Information */}
      <div className={`form-step ${currentStep === 2 ? 'active' : ''}`}>
        <h2>Financial Information</h2>
        
        <div className="form-group">
          <label htmlFor="income">Annual Income *</label>
          <input
            type="number"
            id="income"
            value={formData.financialInfo.income}
            onChange={(e) => handleInputChange('financialInfo', 'income', e.target.value)}
            className={errors.income ? 'error' : ''}
            placeholder="Enter your annual income"
            min="0"
          />
          {errors.income && <div className="error-message">{errors.income}</div>}
        </div>

        <div className="form-group">
          <label htmlFor="employment">Employment Status *</label>
          <select
            id="employment"
            value={formData.financialInfo.employment}
            onChange={(e) => handleInputChange('financialInfo', 'employment', e.target.value)}
            className={errors.employment ? 'error' : ''}
          >
            <option value="">Select employment status</option>
            <option value="Full-time Employee">Full-time Employee</option>
            <option value="Part-time Employee">Part-time Employee</option>
            <option value="Self-employed">Self-employed</option>
            <option value="Contractor">Contractor</option>
            <option value="Retired">Retired</option>
            <option value="Unemployed">Unemployed</option>
          </select>
          {errors.employment && <div className="error-message">{errors.employment}</div>}
        </div>

        <div className="form-group">
          <label htmlFor="loanAmount">Loan Amount Requested *</label>
          <input
            type="number"
            id="loanAmount"
            value={formData.financialInfo.loanAmount}
            onChange={(e) => handleInputChange('financialInfo', 'loanAmount', e.target.value)}
            className={errors.loanAmount ? 'error' : ''}
            placeholder="Enter loan amount"
            min="0"
          />
          {errors.loanAmount && <div className="error-message">{errors.loanAmount}</div>}
        </div>
      </div>

      {/* Step 3: Review & Submit */}
      <div className={`form-step ${currentStep === 3 ? 'active' : ''}`}>
        <h2>Review Your Application</h2>
        
        <div style={{ marginBottom: '2rem' }}>
          <h3 style={{ color: '#2c3e50', marginBottom: '1rem' }}>Personal Information</h3>
          <p><strong>Name:</strong> {formData.personalInfo.name}</p>
          <p><strong>Email:</strong> {formData.personalInfo.email}</p>
          <p><strong>Phone:</strong> {formData.personalInfo.phone}</p>
          <p><strong>SSN:</strong> {formData.personalInfo.ssn}</p>
        </div>

        <div style={{ marginBottom: '2rem' }}>
          <h3 style={{ color: '#2c3e50', marginBottom: '1rem' }}>Financial Information</h3>
          <p><strong>Annual Income:</strong> {formatCurrency(formData.financialInfo.income)}</p>
          <p><strong>Employment:</strong> {formData.financialInfo.employment}</p>
          <p><strong>Loan Amount:</strong> {formatCurrency(formData.financialInfo.loanAmount)}</p>
        </div>

        <div style={{ 
          background: '#f8f9fa', 
          padding: '1rem', 
          borderRadius: '4px',
          marginBottom: '2rem'
        }}>
          <p style={{ fontSize: '0.9rem', color: '#6c757d' }}>
            By submitting this application, you agree to the terms and conditions. 
            Your application will be reviewed and you will be notified of the decision.
          </p>
        </div>
      </div>

      <div className="form-navigation">
        <button
          type="button"
          className="btn btn-secondary"
          onClick={handlePrevious}
          disabled={currentStep === 1}
        >
          Previous
        </button>
        
        {currentStep < 3 ? (
          <button
            type="button"
            className="btn btn-primary"
            onClick={handleNext}
          >
            Next
          </button>
        ) : (
          <button
            type="button"
            className="btn btn-primary"
            onClick={handleSubmit}
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Submitting...' : 'Submit Application'}
          </button>
        )}
      </div>
    </div>
  );
};

export default ApplicationForm;