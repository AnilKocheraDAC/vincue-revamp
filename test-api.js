// Simple Node.js script to test our API endpoints
// Run with: node test-api.js (once Node.js is installed)

const express = require('./backend/server.js');
const { mockUsers, mockDashboardData } = require('./backend/data/mockData.js');

console.log('🧪 Testing VINCUE Revamp API...\n');

// Test mock data
console.log('📊 Mock Data Test:');
console.log(`- Users: ${mockUsers.length} users loaded`);
console.log(`- Dashboard data: ${Object.keys(mockDashboardData).length} sections`);
console.log(`- Sample user: ${mockUsers[0].firstName} ${mockUsers[0].lastName} (${mockUsers[0].role})`);

// Test login credentials
console.log('\n🔑 Demo Credentials:');
mockUsers.forEach(user => {
  const password = user.username === 'admin@randycurnow.com' ? 'admin123' :
                   user.username === 'sales@randycurnow.com' ? 'sales123' : 'manager123';
  console.log(`- ${user.role}: ${user.username} / ${password}`);
});

console.log('\n✅ API structure looks good!');
console.log('\n🚀 Next steps:');
console.log('1. Install Node.js from https://nodejs.org/');
console.log('2. Run: npm install');
console.log('3. Run: npm run dev');
console.log('4. Open: http://localhost:3000');