const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 3001;

// Middleware
app.use(cors());
app.use(express.json());

// In-memory storage
let applications = [];
let applicationCounter = 1;
let creditChecks = {};
let documents = {};

// Helper function to generate application ID
const generateAppId = () => {
  return `APP${applicationCounter.toString().padStart(3, '0')}`;
};

// Helper function to simulate status updates
const simulateStatusUpdate = (appId) => {
  setTimeout(() => {
    const app = applications.find(a => a.id === appId);
    if (app && app.status === 'Pending') {
      app.status = 'Under Review';
      console.log(`Application ${appId} moved to Under Review`);
      
      // Simulate final decision after another 3 seconds
      setTimeout(() => {
        const finalApp = applications.find(a => a.id === appId);
        if (finalApp && finalApp.status === 'Under Review') {
          // Random approval/rejection (70% approval rate)
          finalApp.status = Math.random() > 0.3 ? 'Approved' : 'Rejected';
          console.log(`Application ${appId} ${finalApp.status}`);
        }
      }, 3000);
    }
  }, 2000);
};

// Mock credit check function
const mockCreditCheck = (applicationData) => {
  const creditScore = Math.floor(Math.random() * (850 - 300) + 300);
  const debtToIncome = (applicationData.financialInfo.loanAmount * 0.05) / applicationData.financialInfo.income; // Assuming 5% annual payment
  const riskLevel = creditScore > 740 ? 'Low Risk' : creditScore > 640 ? 'Medium Risk' : 'High Risk';
  const approvalProbability = creditScore > 740 ? 85 + Math.floor(Math.random() * 15) : 
                             creditScore > 640 ? 60 + Math.floor(Math.random() * 25) : 
                             20 + Math.floor(Math.random() * 40);
  
  return { 
    creditScore, 
    debtToIncome: Math.round(debtToIncome * 100) / 100, 
    riskLevel, 
    approvalProbability,
    checkedAt: new Date().toISOString()
  };
};

// Mock document processing function
const mockDocumentProcessing = (fileName, type) => {
  const extractedData = {
    "W2": { annualIncome: 75000 + Math.floor(Math.random() * 25000), employer: "Tech Corp Inc" },
    "Pay Stub": { monthlyIncome: 6000 + Math.floor(Math.random() * 2000), payPeriod: "Monthly" },
    "Bank Statement": { avgBalance: 15000 + Math.floor(Math.random() * 10000), accountType: "Checking" },
    "ID": { verified: true, issueDate: "2020-01-15" }
  };
  
  return {
    fileName,
    type,
    uploadedAt: new Date().toISOString(),
    status: "Processed",
    extractedData: extractedData[type] || {},
    processingTime: Math.floor(Math.random() * 3) + 1 + " seconds"
  };
};

// Automated decision engine
const automatedDecision = (application, creditData, documents) => {
  let score = 0;
  
  // Credit score impact (40 points max)
  if (creditData.creditScore > 740) score += 40;
  else if (creditData.creditScore > 640) score += 25;
  else score += 10;
  
  // Debt-to-income ratio (30 points max)
  if (creditData.debtToIncome < 0.28) score += 30;
  else if (creditData.debtToIncome < 0.36) score += 20;
  else score += 5;
  
  // Document completeness (30 points max)
  const requiredDocs = ["W2", "Pay Stub", "Bank Statement", "ID"];
  const uploadedTypes = documents.map(d => d.type);
  const docScore = (requiredDocs.filter(doc => uploadedTypes.includes(doc)).length / requiredDocs.length) * 30;
  score += docScore;
  
  // Decision logic
  if (score >= 85) return { decision: "Auto-Approved", confidence: "High", score: Math.round(score) };
  else if (score >= 65) return { decision: "Conditional Approval", confidence: "Medium", score: Math.round(score) };
  else if (score >= 45) return { decision: "Manual Review Required", confidence: "Low", score: Math.round(score) };
  else return { decision: "Auto-Rejected", confidence: "High", score: Math.round(score) };
};

// Routes
// Get all applications
app.get('/api/applications', (req, res) => {
  res.json(applications);
});

// Get specific application
app.get('/api/applications/:id', (req, res) => {
  const app = applications.find(a => a.id === req.params.id);
  if (app) {
    res.json(app);
  } else {
    res.status(404).json({ error: 'Application not found' });
  }
});

// Submit new application
app.post('/api/applications', (req, res) => {
  const { personalInfo, financialInfo } = req.body;
  
  // Basic validation
  if (!personalInfo || !financialInfo) {
    return res.status(400).json({ error: 'Missing required fields' });
  }
  
  const newApplication = {
    id: generateAppId(),
    timestamp: new Date().toISOString(),
    personalInfo,
    financialInfo,
    status: 'Pending'
  };
  
  applications.push(newApplication);
  applicationCounter++;
  
  // Start status simulation
  simulateStatusUpdate(newApplication.id);
  
  res.status(201).json(newApplication);
});

// Update application status
app.put('/api/applications/:id/status', (req, res) => {
  const { status } = req.body;
  const app = applications.find(a => a.id === req.params.id);
  
  if (!app) {
    return res.status(404).json({ error: 'Application not found' });
  }
  
  app.status = status;
  res.json(app);
});

// Credit check endpoint
app.post('/api/credit-check/:applicationId', (req, res) => {
  const application = applications.find(a => a.id === req.params.applicationId);
  if (!application) {
    return res.status(404).json({ error: 'Application not found' });
  }
  
  const creditData = mockCreditCheck(application);
  creditChecks[req.params.applicationId] = creditData;
  
  res.json(creditData);
});

// Get credit check for application
app.get('/api/credit-check/:applicationId', (req, res) => {
  const creditData = creditChecks[req.params.applicationId];
  if (!creditData) {
    return res.status(404).json({ error: 'Credit check not found' });
  }
  res.json(creditData);
});

// Document upload endpoint
app.post('/api/applications/:id/documents', (req, res) => {
  const { fileName, type } = req.body;
  const applicationId = req.params.id;
  
  if (!applications.find(a => a.id === applicationId)) {
    return res.status(404).json({ error: 'Application not found' });
  }
  
  // Simulate processing delay
  setTimeout(() => {
    const processedDoc = mockDocumentProcessing(fileName, type);
    
    if (!documents[applicationId]) {
      documents[applicationId] = [];
    }
    documents[applicationId].push(processedDoc);
    
    // Send processed document back (in real app, this would be via WebSocket)
    res.json(processedDoc);
  }, 2000);
});

// Get documents for application
app.get('/api/applications/:id/documents', (req, res) => {
  const docs = documents[req.params.id] || [];
  res.json(docs);
});

// Process application with automated decision
app.post('/api/applications/:id/process', (req, res) => {
  const application = applications.find(a => a.id === req.params.id);
  if (!application) {
    return res.status(404).json({ error: 'Application not found' });
  }
  
  const creditData = creditChecks[req.params.id];
  const appDocuments = documents[req.params.id] || [];
  
  if (!creditData) {
    return res.status(400).json({ error: 'Credit check required before processing' });
  }
  
  const decision = automatedDecision(application, creditData, appDocuments);
  
  // Update application status based on decision
  if (decision.decision === 'Auto-Approved') {
    application.status = 'Approved';
  } else if (decision.decision === 'Auto-Rejected') {
    application.status = 'Rejected';
  } else {
    application.status = 'Under Review';
  }
  
  res.json({
    applicationId: req.params.id,
    decision,
    creditData,
    documents: appDocuments,
    processedAt: new Date().toISOString()
  });
});

// Health check
app.get('/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    applications: applications.length,
    creditChecks: Object.keys(creditChecks).length,
    documents: Object.keys(documents).length
  });
});

app.listen(PORT, () => {
  console.log(`Mortgage backend server running on port ${PORT}`);
  console.log(`Health check: http://localhost:${PORT}/health`);
});