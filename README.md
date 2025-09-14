# Mortgage Application System

A minimal mortgage application system built with React frontend and Node.js/Express backend.

## Features

### Core Features
- **3-Step Application Form**: Personal info, financial info, and review/submit
- **Form Validation**: Required field validation with error messages
- **Applications Dashboard**: View all submitted applications in a table
- **Status Simulation**: Automatic status updates (Pending → Under Review → Approved/Rejected)
- **Application Details**: Click on any application to view full details
- **Real-time Updates**: Dashboard refreshes every 5 seconds to show status changes

### Advanced Features
- **Real-time Credit Score Check**: Mock credit scoring with risk assessment and approval probability
- **Document Upload Simulation**: Upload documents with automatic OCR processing and data extraction
- **Automated Decision Engine**: Intelligent approval system with scoring algorithm
- **Risk Assessment**: Debt-to-income ratio calculation and risk level classification
- **Document Processing**: Simulated OCR with extracted data from W2, Pay Stub, Bank Statement, and ID
- **Decision Breakdown**: Detailed scoring explanation for transparency

## Tech Stack

- **Frontend**: React with basic CSS styling
- **Backend**: Node.js/Express with in-memory storage
- **No external UI libraries** - pure CSS styling
- **No database** - uses in-memory array storage

## Quick Start

### 1. Install Backend Dependencies
```bash
cd backend
npm install
```

### 2. Install Frontend Dependencies
```bash
cd frontend
npm install
```

### 3. Start the Backend Server
```bash
cd backend
npm start
```
The backend will run on http://localhost:3001

### 4. Start the Frontend (in a new terminal)
```bash
cd frontend
npm start
```
The frontend will run on http://localhost:3000

## API Endpoints

### Core Endpoints
- `GET /api/applications` - Get all applications
- `GET /api/applications/:id` - Get specific application
- `POST /api/applications` - Submit new application
- `PUT /api/applications/:id/status` - Update application status
- `GET /health` - Health check

### Advanced Features Endpoints
- `POST /api/credit-check/:applicationId` - Run credit check for application
- `GET /api/credit-check/:applicationId` - Get credit check results
- `POST /api/applications/:id/documents` - Upload document for processing
- `GET /api/applications/:id/documents` - Get uploaded documents
- `POST /api/applications/:id/process` - Process application with automated decision

## Application Flow

### Basic Flow
1. **Submit Application**: Fill out the 3-step form with personal and financial information
2. **Automatic Processing**: Application starts with "Pending" status
3. **Status Updates**: After 2 seconds → "Under Review", after 5 more seconds → "Approved" or "Rejected"
4. **View Dashboard**: See all applications and their current status
5. **View Details**: Click on any application to see full information

### Advanced Workflow
1. **Credit Check**: Click "Credit" button to run real-time credit scoring
2. **Document Upload**: Click "Upload" to simulate document processing with OCR
3. **Automated Processing**: Click "Process" to run the decision engine
4. **Decision Results**: View detailed scoring breakdown and approval decision
5. **Conditional Approvals**: See specific conditions for conditional approvals

## Sample Data Structure

```javascript
{
  id: "APP001",
  timestamp: "2024-01-15T10:30:00Z",
  personalInfo: {
    name: "John Doe",
    email: "john@email.com",
    phone: "555-0123",
    ssn: "123-45-6789"
  },
  financialInfo: {
    income: 75000,
    employment: "Software Engineer",
    loanAmount: 250000
  },
  status: "Pending"
}
```

## Development Notes

- Backend uses in-memory storage (data resets on server restart)
- Frontend proxies API calls to backend via package.json proxy setting
- Status simulation runs automatically for new applications
- No authentication or real database - designed for demo purposes
- Form validation includes email format and SSN format checking

## File Structure

```
mortgage-app/
├── backend/
│   ├── server.js          # Express server with API endpoints
│   └── package.json       # Backend dependencies
└── frontend/
    ├── src/
    │   ├── App.js         # Main app component with routing
    │   ├── App.css        # All styling
    │   ├── components/
    │   │   ├── ApplicationForm.js  # 3-step form component
    │   │   └── Dashboard.js        # Applications dashboard
    │   └── index.js       # React entry point
    ├── public/index.html  # HTML template
    └── package.json       # Frontend dependencies
```

## Success Criteria ✅

### Core Features
- ✅ Application form submits successfully
- ✅ Submitted applications appear in dashboard
- ✅ Status changes automatically after submission
- ✅ Basic navigation works between views
- ✅ No major console errors
- ✅ Form validation works properly
- ✅ Real-time status updates visible in dashboard

### Advanced Features
- ✅ Real-time credit score check with risk assessment
- ✅ Document upload simulation with OCR processing
- ✅ Automated decision engine with scoring algorithm
- ✅ Color-coded credit scores and risk levels
- ✅ Progress bars for approval probability
- ✅ Detailed decision breakdown with scoring explanation
- ✅ Conditional approval conditions display
- ✅ Document processing with extracted data preview