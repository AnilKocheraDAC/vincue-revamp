# Installation Guide

This guide will help you get the VINCUE Revamp application running on your local machine.

## 🎯 Quick Start (5 minutes)

If you want to get up and running quickly with mock data:

### 1. Install Node.js
Download and install Node.js from [nodejs.org](https://nodejs.org/) (v16 or higher)

### 2. Clone and Setup
```bash
# Navigate to your projects directory
cd C:\Users\anilkochera\Projects\revamp

# Install dependencies for both frontend and backend
npm run install-deps
```

### 3. Start the Application
```bash
# Start both servers at once
npm run dev
```

### 4. Access the App
- Open your browser to **http://localhost:3000**
- Login with: **admin@randycurnow.com** / **admin123**

That's it! The app should be running with mock data.

## 🔧 Detailed Setup

### Prerequisites Checklist

Before starting, make sure you have:

- [ ] **Node.js** v16 or higher installed
- [ ] **npm** (comes with Node.js) or **yarn**
- [ ] A code editor (VS Code recommended)
- [ ] Git (optional, for version control)

### Step 1: Install Node.js

#### Windows (current environment):
1. Go to [nodejs.org](https://nodejs.org/)
2. Download the **LTS version** (Long Term Support)
3. Run the installer with default settings
4. Verify installation in PowerShell:
   ```bash
   node --version
   npm --version
   ```

#### Alternative: Using Chocolatey (Windows)
```bash
# Install Chocolatey first (if not installed)
choco install nodejs

# Verify
node --version
npm --version
```

### Step 2: Project Setup

#### Option A: Using the Existing Project Structure
```bash
# You're already in the project directory
cd C:\Users\anilkochera\Projects\revamp

# Install root dependencies
npm install

# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install

# Go back to root
cd ..
```

#### Option B: Using the Convenience Script
```bash
# From the root directory
npm run install-deps
```

### Step 3: Environment Configuration

#### Backend Environment Setup
```bash
# Navigate to backend directory
cd backend

# Copy the example environment file
copy .env.example .env

# Edit the .env file with your preferred editor
notepad .env
```

#### Environment Variables Explained
```env
# Server Configuration
PORT=5000                           # Backend server port
NODE_ENV=development               # Environment mode

# Database (Optional - works with mock data)
DB_SERVER=192.168.8.48            # Your SQL Server address
DB_DATABASE=anil                   # Database name
DB_USER=anil                       # Database username
DB_PASSWORD=anil                   # Database password
DB_PORT=1433                       # SQL Server port
DB_TRUST_SERVER_CERTIFICATE=true  # For local development

# Security
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_EXPIRES_IN=24h                 # Token expiration

# API Configuration
API_VERSION=v1                     # API version
CORS_ORIGIN=http://localhost:3000  # Frontend URL
```

### Step 4: Starting the Application

#### Option A: Start Both Servers Together (Recommended)
```bash
# From the root directory
npm run dev
```

This will start:
- Backend server on **http://localhost:5000**
- Frontend development server on **http://localhost:3000**

#### Option B: Start Servers Separately

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm start
```

### Step 5: Verify Installation

#### Check Backend API
1. Open **http://localhost:5000/api/health**
2. You should see: `{"status":"OK","timestamp":"...","version":"1.0.0"}`

#### Check API Documentation
1. Open **http://localhost:5000/api/docs**
2. You should see the Swagger UI with all API endpoints

#### Check Frontend
1. Open **http://localhost:3000**
2. You should see the VINCUE login page

#### Test Login
Use these demo credentials:
- **Admin**: admin@randycurnow.com / admin123
- **Sales**: sales@randycurnow.com / sales123
- **Manager**: manager@randycurnow.com / manager123

## 🚨 Troubleshooting

### Common Issues and Solutions

#### 1. "node is not recognized"
**Problem**: Node.js not installed or not in PATH
**Solution**: 
- Reinstall Node.js from nodejs.org
- Restart your terminal/PowerShell
- Add Node.js to your PATH manually if needed

#### 2. "npm install" fails
**Problem**: Network issues or permission problems
**Solutions**:
```bash
# Clear npm cache
npm cache clean --force

# Try with different registry
npm install --registry https://registry.npmjs.org/

# Use yarn instead
npm install -g yarn
yarn install
```

#### 3. Backend won't start
**Problem**: Port conflicts or missing dependencies
**Solutions**:
```bash
# Check if port 5000 is in use
netstat -an | findstr :5000

# Use different port
set PORT=5001
npm run dev

# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

#### 4. Frontend won't start
**Problem**: React dependencies or port conflicts
**Solutions**:
```bash
# Clear React cache
cd frontend
npx react-scripts start

# Use different port
set PORT=3001
npm start
```

#### 5. CORS Errors
**Problem**: Frontend and backend on different domains
**Solution**: Update backend `.env` file:
```env
CORS_ORIGIN=http://localhost:3001
```

#### 6. "Cannot connect to database"
**This is OK!** The app works with mock data. If you want to connect to SQL Server:
1. Make sure SQL Server is running
2. Update connection details in `.env`
3. Test connection with SQL Server Management Studio

### Performance Tips

#### Faster Development
```bash
# Skip optional dependencies
npm install --no-optional

# Use npm ci for faster installs (production)
npm ci

# Enable React Fast Refresh
# (automatically enabled in new React apps)
```

#### VSCode Extensions (Recommended)
- ES7+ React/Redux/React-Native snippets
- Styled Components
- Auto Rename Tag
- Prettier - Code formatter
- Thunder Client (for API testing)

## 🔄 Development Workflow

### Daily Development Routine
```bash
# 1. Start your development day
cd C:\Users\anilkochera\Projects\revamp
npm run dev

# 2. Make your changes to frontend/backend

# 3. API testing
# Open http://localhost:5000/api/docs

# 4. Frontend testing  
# Open http://localhost:3000

# 5. Check logs in terminal for errors
```

### Code Organization Tips
```
frontend/src/
├── components/     # Reusable UI components
├── pages/         # Route/page components  
├── hooks/         # Custom React hooks
├── services/      # API calls and business logic
├── styles/        # Theme and styling
└── utils/         # Helper functions

backend/
├── routes/        # Express route handlers
├── data/          # Mock data and models
├── middleware/    # Custom middleware
└── utils/         # Helper functions
```

## 🚀 Ready for Development!

Once everything is running:

1. **Frontend**: http://localhost:3000
2. **Backend**: http://localhost:5000  
3. **API Docs**: http://localhost:5000/api/docs
4. **Test Login**: admin@randycurnow.com / admin123

You now have a fully functional VINCUE-inspired dealership management system ready for development!

## 📞 Getting Help

If you run into issues:

1. **Check the console** - Most errors show helpful messages
2. **Review the README.md** - Contains detailed technical information
3. **Test API endpoints** - Use the Swagger UI at `/api/docs`
4. **Check network requests** - Use browser developer tools
5. **Verify environment** - Make sure `.env` file is configured correctly

Happy coding! 🎉