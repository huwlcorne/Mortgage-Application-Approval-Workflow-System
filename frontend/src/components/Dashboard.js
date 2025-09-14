import React, { useState, useEffect } from 'react';

const Dashboard = () => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedApplication, setSelectedApplication] = useState(null);
  const [creditData, setCreditData] = useState(null);
  const [documents, setDocuments] = useState([]);
  const [processingResult, setProcessingResult] = useState(null);
  const [showCreditModal, setShowCreditModal] = useState(false);
  const [showDocumentModal, setShowDocumentModal] = useState(false);
  const [showProcessModal, setShowProcessModal] = useState(false);

  const fetchApplications = async () => {
    try {
      const response = await fetch('/api/applications');
      if (response.ok) {
        const data = await response.json();
        setApplications(data);
      }
    } catch (error) {
      console.error('Error fetching applications:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApplications();
    
    // Refresh applications every 5 seconds to see status updates
    const interval = setInterval(fetchApplications, 5000);
    return () => clearInterval(interval);
  }, []);

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const getStatusClass = (status) => {
    switch (status.toLowerCase()) {
      case 'pending':
        return 'status-pending';
      case 'under review':
        return 'status-under-review';
      case 'approved':
        return 'status-approved';
      case 'rejected':
        return 'status-rejected';
      default:
        return 'status-pending';
    }
  };

  const handleRowClick = async (applicationId) => {
    try {
      const response = await fetch(`/api/applications/${applicationId}`);
      if (response.ok) {
        const data = await response.json();
        setSelectedApplication(data);
      }
    } catch (error) {
      console.error('Error fetching application details:', error);
    }
  };

  const handleCreditCheck = async (applicationId) => {
    try {
      const response = await fetch(`/api/credit-check/${applicationId}`, {
        method: 'POST'
      });
      if (response.ok) {
        const data = await response.json();
        setCreditData(data);
        setShowCreditModal(true);
      }
    } catch (error) {
      console.error('Error running credit check:', error);
    }
  };

  const handleDocumentUpload = async (applicationId, fileName, type) => {
    try {
      const response = await fetch(`/api/applications/${applicationId}/documents`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ fileName, type }),
      });
      if (response.ok) {
        const data = await response.json();
        setDocuments(prev => [...prev, data]);
        setShowDocumentModal(true);
      }
    } catch (error) {
      console.error('Error uploading document:', error);
    }
  };

  const handleProcessApplication = async (applicationId) => {
    try {
      const response = await fetch(`/api/applications/${applicationId}/process`, {
        method: 'POST'
      });
      if (response.ok) {
        const data = await response.json();
        setProcessingResult(data);
        setShowProcessModal(true);
        fetchApplications(); // Refresh applications to show updated status
      }
    } catch (error) {
      console.error('Error processing application:', error);
    }
  };

  const closeModal = () => {
    setSelectedApplication(null);
    setShowCreditModal(false);
    setShowDocumentModal(false);
    setShowProcessModal(false);
    setCreditData(null);
    setDocuments([]);
    setProcessingResult(null);
  };

  if (loading) {
    return (
      <div className="dashboard-container">
        <h2>Loading applications...</h2>
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h2>Applications Dashboard</h2>
        <button className="refresh-btn" onClick={fetchApplications}>
          Refresh
        </button>
      </div>

      {applications.length === 0 ? (
        <div className="no-applications">
          <div className="no-apps-icon">📋</div>
          <h3>No Applications Found</h3>
          <p>No mortgage applications have been submitted yet.</p>
        </div>
      ) : (
        <div className="applications-grid">
          {applications.map((app) => (
            <div key={app.id} className="application-card">
              <div className="card-header">
                <h3>Application #{app.id}</h3>
                <span className={`status-badge ${getStatusClass(app.status)}`}>
                  {app.status}
                </span>
              </div>
              
              <div className="card-body">
                <div className="applicant-info">
                  <div className="avatar">{app.personalInfo.name[0]}</div>
                  <div>
                    <p className="name">{app.personalInfo.name}</p>
                    <p className="email">{app.personalInfo.email}</p>
                  </div>
                </div>
                
                <div className="loan-details">
                  <span className="amount">{formatCurrency(app.financialInfo.loanAmount)}</span>
                  <span className="date">{formatDate(app.timestamp)}</span>
                </div>
              </div>
              
              <div className="card-actions">
                <button 
                  className="btn-view"
                  onClick={() => handleRowClick(app.id)}
                >
                  View Details
                </button>
                <button 
                  className="btn-process"
                  onClick={() => handleCreditCheck(app.id)}
                  title="Run Credit Check"
                >
                  Credit
                </button>
                <button 
                  className="btn-process"
                  onClick={() => handleDocumentUpload(app.id, `document_${Date.now()}.pdf`, 'W2')}
                  title="Upload Document"
                >
                  Upload
                </button>
                <button 
                  className="btn-process"
                  onClick={() => handleProcessApplication(app.id)}
                  title="Process Application"
                >
                  Process
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Application Details Modal */}
      {selectedApplication && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Application Details - {selectedApplication.id}</h3>
              <button className="close-btn" onClick={closeModal}>×</button>
            </div>

            <div className="modal-section">
              <h4>Application Status</h4>
              <span className={`status-badge ${getStatusClass(selectedApplication.status)}`}>
                {selectedApplication.status}
              </span>
              <p>Submitted: {formatDate(selectedApplication.timestamp)}</p>
            </div>

            <div className="modal-section">
              <h4>Personal Information</h4>
              <p><strong>Name:</strong> {selectedApplication.personalInfo.name}</p>
              <p><strong>Email:</strong> {selectedApplication.personalInfo.email}</p>
              <p><strong>Phone:</strong> {selectedApplication.personalInfo.phone}</p>
              <p><strong>SSN:</strong> {selectedApplication.personalInfo.ssn}</p>
            </div>

            <div className="modal-section">
              <h4>Financial Information</h4>
              <p><strong>Annual Income:</strong> {formatCurrency(selectedApplication.financialInfo.income)}</p>
              <p><strong>Employment:</strong> {selectedApplication.financialInfo.employment}</p>
              <p><strong>Loan Amount:</strong> {formatCurrency(selectedApplication.financialInfo.loanAmount)}</p>
            </div>

            <div style={{ marginTop: '2rem', textAlign: 'right' }}>
              <button className="btn btn-secondary" onClick={closeModal}>
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Credit Check Modal */}
      {showCreditModal && creditData && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Credit Check Results</h3>
              <button className="close-btn" onClick={closeModal}>×</button>
            </div>

            <div className="modal-section">
              <h4>Credit Score</h4>
              <div className={`credit-score ${creditData.creditScore > 740 ? 'excellent' : creditData.creditScore > 640 ? 'good' : 'poor'}`}>
                {creditData.creditScore}
              </div>
              <p>Risk Level: <span className={`risk-level ${creditData.riskLevel.toLowerCase().replace(' ', '-')}`}>{creditData.riskLevel}</span></p>
            </div>

            <div className="modal-section">
              <h4>Financial Analysis</h4>
              <p><strong>Debt-to-Income Ratio:</strong> {(creditData.debtToIncome * 100).toFixed(1)}%</p>
              <p><strong>Approval Probability:</strong></p>
              <div className="progress-bar-container">
                <div className="progress-bar-fill" style={{width: `${creditData.approvalProbability}%`}}></div>
                <span className="progress-text">{creditData.approvalProbability}%</span>
              </div>
            </div>

            <div style={{ marginTop: '2rem', textAlign: 'right' }}>
              <button className="btn btn-secondary" onClick={closeModal}>Close</button>
            </div>
          </div>
        </div>
      )}

      {/* Document Processing Modal */}
      {showDocumentModal && documents.length > 0 && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Document Processing Results</h3>
              <button className="close-btn" onClick={closeModal}>×</button>
            </div>

            {documents.map((doc, index) => (
              <div key={index} className="modal-section">
                <h4>{doc.fileName}</h4>
                <p><strong>Type:</strong> {doc.type}</p>
                <p><strong>Status:</strong> <span className="status-processed">{doc.status}</span></p>
                <p><strong>Processing Time:</strong> {doc.processingTime}</p>
                
                {doc.extractedData && Object.keys(doc.extractedData).length > 0 && (
                  <div>
                    <h5>Extracted Data:</h5>
                    {Object.entries(doc.extractedData).map(([key, value]) => (
                      <p key={key}><strong>{key}:</strong> {value.toString()}</p>
                    ))}
                  </div>
                )}
              </div>
            ))}

            <div style={{ marginTop: '2rem', textAlign: 'right' }}>
              <button className="btn btn-secondary" onClick={closeModal}>Close</button>
            </div>
          </div>
        </div>
      )}

      {/* Processing Results Modal */}
      {showProcessModal && processingResult && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Application Processing Results</h3>
              <button className="close-btn" onClick={closeModal}>×</button>
            </div>

            <div className="modal-section">
              <h4>Decision</h4>
              <div className={`decision-result ${processingResult.decision.decision.toLowerCase().replace(' ', '-')}`}>
                {processingResult.decision.decision}
              </div>
              <p><strong>Confidence:</strong> {processingResult.decision.confidence}</p>
              <p><strong>Score:</strong> {processingResult.decision.score}/100</p>
            </div>

            <div className="modal-section">
              <h4>Decision Breakdown</h4>
              <p><strong>Credit Score Impact:</strong> {processingResult.creditData.creditScore > 740 ? '40 points' : processingResult.creditData.creditScore > 640 ? '25 points' : '10 points'}</p>
              <p><strong>Debt-to-Income Impact:</strong> {processingResult.creditData.debtToIncome < 0.28 ? '30 points' : processingResult.creditData.debtToIncome < 0.36 ? '20 points' : '5 points'}</p>
              <p><strong>Document Completeness:</strong> {Math.round((processingResult.documents.length / 4) * 30)} points</p>
            </div>

            {processingResult.decision.decision === 'Conditional Approval' && (
              <div className="modal-section">
                <h4>Conditions</h4>
                <ul>
                  <li>Provide additional income verification</li>
                  <li>Reduce loan amount by 10%</li>
                  <li>Higher interest rate (0.5% increase)</li>
                </ul>
              </div>
            )}

            <div style={{ marginTop: '2rem', textAlign: 'right' }}>
              <button className="btn btn-secondary" onClick={closeModal}>Close</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;