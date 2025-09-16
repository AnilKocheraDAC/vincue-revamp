# 🚗 VINCUE Revamp - Tech Stack Documentation

## 📋 **Project Overview**
A modern dealership management system with AI-powered customer win-back functionality, built to replicate and enhance the VINCUE interface with advanced automation capabilities.

---

## 🎯 **Core Technology Stack**

### **Frontend (React SPA)**
- **Framework**: React 18.x
- **Routing**: React Router DOM v6
- **Styling**: styled-components (CSS-in-JS)
- **Icons**: Lucide React
- **State Management**: React Query + useState/useContext
- **Build Tool**: Create React App (Webpack)
- **Development**: Hot reload, ESLint, Prettier

### **Backend (Node.js API)**
- **Runtime**: Node.js 18+
- **Framework**: Express.js
- **Database**: Microsoft SQL Server (mssql)
- **Authentication**: JWT (JSON Web Tokens)
- **Password Security**: bcryptjs
- **API Documentation**: Swagger UI
- **Environment**: dotenv for configuration
- **Development**: Nodemon for auto-restart

### **Database Architecture**
- **Primary DB**: Microsoft SQL Server
- **Connection**: mssql npm package
- **Schema**: Users, Dealerships, Inventory, Win-Back tables
- **Data Strategy**: Real DB + Mock data for rapid development

### **Development Tools**
- **Environment Manager**: Conda (revamp environment)
- **Package Manager**: npm
- **Concurrent Processes**: concurrently (frontend + backend)
- **Version Control**: Git
- **Terminal**: PowerShell (Windows)

---

## 🔥 **Advanced Features**

### **AI-Powered Phone Calls**
- **AI Platform**: Vapi.ai (Voice AI)
- **Automation**: Make.com (workflow automation)
- **Voice Provider**: ElevenLabs (Bailey's voice)
- **LLM**: OpenAI GPT-3.5-turbo
- **Integration**: Webhook-triggered real-time calls

### **Global Search System**
- **Search Scope**: Vehicles, Users, Activities
- **Implementation**: Debounced input + backend filtering
- **Data Source**: Mock data for consistency
- **Results**: Categorized with click navigation

### **Win-Back Engine**
- **Customer Analytics**: Equity calculation, readiness scoring
- **Campaign Management**: Multi-channel (Email, SMS, AI calls)
- **Real-time Tracking**: Live call logs, campaign analytics
- **Demo Data**: Compelling mock analytics for presentations

---

## 📁 **Project Structure**

```
revamp/
├── frontend/                    # React application
│   ├── public/                 # Static assets
│   ├── src/
│   │   ├── components/         # Reusable UI components
│   │   │   ├── Header.js       # Two-row navigation
│   │   │   ├── GlobalSearch.js # Search functionality
│   │   │   └── CampaignSender.js # AI call campaigns
│   │   ├── pages/              # Route components
│   │   │   ├── DashboardPage.js # Main VINCUE-style dashboard
│   │   │   ├── WinBackDashboard.js # AI win-back interface
│   │   │   └── VehicleDetailPage.js # Search result details
│   │   ├── contexts/           # React contexts
│   │   ├── hooks/              # Custom hooks
│   │   └── App.js              # Main app component
│   └── package.json            # Frontend dependencies
├── backend/                     # Express API server
│   ├── routes/                 # API endpoints
│   │   ├── auth.js             # Authentication
│   │   ├── search.js           # Global search API
│   │   └── winback.js          # Win-back engine API
│   ├── middleware/             # Auth middleware
│   ├── database/               # DB connection & schemas
│   ├── data/                   # Mock data files
│   └── server.js               # Express server setup
├── docs/                       # Documentation
│   ├── CUSTOMER_WINBACK_ENGINE.md
│   └── TECH_STACK_DOCUMENTATION.md
└── package.json                # Root scripts & dependencies
```

---

## 🚀 **Key Scripts**

```bash
# Development (runs both frontend & backend)
npm run dev

# Individual processes
npm run server    # Backend only (port 5000)
npm run client    # Frontend only (port 3000)

# Production
npm run build     # Build frontend for production
npm start         # Start production server

# Dependencies
npm run install-deps  # Install all dependencies
```

---

## 🔐 **Security & Authentication**

### **JWT Implementation**
- **Access Tokens**: Short-lived (1 hour)
- **Refresh Strategy**: Re-login based
- **Storage**: localStorage (frontend)
- **Middleware**: Protected routes with role checking

### **Role-Based Access Control**
- **Roles**: admin, manager, sales, service
- **Permissions**: Route-level + feature-level restrictions
- **Navigation**: Dynamic based on user role

### **API Security**
- **CORS**: Configured for development
- **Headers**: Security headers for production
- **Validation**: Input sanitization
- **Error Handling**: Structured error responses

---

## 📊 **Data Flow Architecture**

### **Search System**
```
User Input → Debounced API Call → Backend Filter → Mock Data → Categorized Results → Frontend Display
```

### **AI Phone Calls**
```
UI Campaign → Make.com Webhook → Vapi AI Agent → Real Phone Call → Live Status Updates
```

### **Authentication**
```
Login Form → JWT Generation → Protected Routes → Role Validation → Feature Access
```

---

## 🎨 **UI/UX Design System**

### **VINCUE Style Guide**
- **Colors**: Black (#1a1a1a), Red (#c41e3a), White (#ffffff)
- **Typography**: Professional, clean fonts
- **Spacing**: Consistent 8px grid system
- **Shadows**: Subtle depth with box-shadow
- **Animations**: Smooth transitions, subtle hover effects

### **Component Philosophy**
- **Styled Components**: CSS-in-JS for component isolation
- **Responsive**: Mobile-first design approach
- **Accessibility**: ARIA labels, keyboard navigation
- **Performance**: Lazy loading, memoization

---

## 🔧 **Development Workflow**

### **Environment Setup**
1. **Conda Environment**: `conda activate revamp`
2. **Database**: SQL Server connection
3. **Dependencies**: `npm run install-deps`
4. **Development**: `npm run dev`

### **Feature Development**
1. **Backend API**: Create routes in `/backend/routes/`
2. **Frontend UI**: Build components in `/frontend/src/components/`
3. **Integration**: Connect via React Query
4. **Testing**: Manual testing + browser dev tools

---

## 📈 **Performance Considerations**

### **Frontend Optimization**
- **Code Splitting**: React.lazy() for route components
- **State Management**: Minimal re-renders with React Query
- **Asset Optimization**: Compressed images, lazy loading
- **Bundle Size**: Tree shaking, production builds

### **Backend Optimization**
- **Database**: Indexed queries, connection pooling
- **Caching**: In-memory caching for frequent data
- **API Design**: RESTful endpoints, pagination
- **Error Handling**: Graceful degradation

---

## 🌐 **Deployment Architecture**

### **Development**
- **Frontend**: http://localhost:3000
- **Backend**: http://localhost:5000
- **Database**: Local SQL Server instance

### **Production Ready**
- **Frontend**: Static build deployment
- **Backend**: Node.js server (PM2/Docker)
- **Database**: Production SQL Server
- **Environment**: Environment-specific configs

---

## 🤖 **AI Integration Details**

### **Vapi Configuration**
- **Agent**: Bailey (dealership specialist)
- **Voice**: ElevenLabs professional female
- **Model**: GPT-3.5-turbo for conversations
- **Duration**: 2-3 minute calls
- **Webhook**: Make.com integration

### **Make.com Workflow**
- **Trigger**: Webhook from React UI
- **Processing**: Customer data formatting
- **Action**: Vapi AI call initiation
- **Logging**: Call results back to system

---

## 📝 **Documentation Standards**

### **Code Documentation**
- **Components**: JSDoc comments for complex functions
- **APIs**: Swagger documentation
- **README**: Setup and usage instructions
- **Architecture**: High-level system docs

### **Business Documentation**
- **Feature Specs**: Detailed requirement documents
- **User Guides**: End-user documentation
- **Technical Specs**: Implementation details
- **Demo Scripts**: Presentation materials

---

## 🎯 **Next Phase Roadmap**

### **Immediate Enhancements**
- [ ] Real-time WebSocket notifications
- [ ] Advanced analytics dashboard
- [ ] Mobile responsive optimization
- [ ] Automated testing suite

### **AI Expansion**
- [ ] Voice-to-text call transcriptions
- [ ] Sentiment analysis on calls
- [ ] Predictive customer scoring
- [ ] Automated follow-up scheduling

### **Enterprise Features**
- [ ] Multi-dealership support
- [ ] Advanced reporting
- [ ] Integration APIs
- [ ] White-label customization

---

**Built with ❤️ for the future of dealership technology**
