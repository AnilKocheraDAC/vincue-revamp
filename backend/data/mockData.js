// Mock data for VINCUE dealership management system

const mockUsers = [
  {
    id: 1,
    username: 'admin@randycurnow.com',
    password: '$2a$10$Xx1.tHGHG.HashExample', // password: 'admin123'
    role: 'admin',
    dealershipId: 1,
    firstName: 'John',
    lastName: 'Administrator',
    email: 'admin@randycurnow.com',
    isActive: true,
    createdAt: '2024-01-01T00:00:00Z'
  },
  {
    id: 2,
    username: 'sales@randycurnow.com',
    password: '$2a$10$Xx2.tHGHG.HashExample', // password: 'sales123'
    role: 'team_member',
    dealershipId: 1,
    firstName: 'Sarah',
    lastName: 'Johnson',
    email: 'sales@randycurnow.com',
    isActive: true,
    createdAt: '2024-01-15T00:00:00Z'
  },
  {
    id: 3,
    username: 'manager@randycurnow.com',
    password: '$2a$10$Xx3.tHGHG.HashExample', // password: 'manager123'
    role: 'team_member',
    dealershipId: 1,
    firstName: 'Mike',
    lastName: 'Wilson',
    email: 'manager@randycurnow.com',
    isActive: true,
    createdAt: '2024-02-01T00:00:00Z'
  }
];

const mockDealerships = [
  {
    id: 1,
    name: 'Randy Curnow Buick GMC Kansas City',
    address: '12345 Main Street, Kansas City, MO 64111',
    phone: '(816) 555-0123',
    website: 'www.randycurnowbuickgmc.com',
    isActive: true,
    createdAt: '2024-01-01T00:00:00Z'
  }
];

const mockInventory = [
  {
    id: 1,
    vin: '1G6DR5EK3H0123456',
    make: 'Buick',
    model: 'Enclave',
    year: 2024,
    trim: 'Essence',
    color: 'Summit White',
    mileage: 15,
    price: 45995,
    cost: 41000,
    daysOnLot: 12,
    status: 'available',
    images: ['/images/buick-enclave-1.jpg'],
    dealershipId: 1
  },
  {
    id: 2,
    vin: '1GTU9EEL5NZ234567',
    make: 'GMC',
    model: 'Sierra 1500',
    year: 2023,
    trim: 'SLT',
    color: 'Onyx Black',
    mileage: 28450,
    price: 52995,
    cost: 48000,
    daysOnLot: 23,
    status: 'available',
    images: ['/images/gmc-sierra-1.jpg'],
    dealershipId: 1
  },
  {
    id: 3,
    vin: '1G6DH5EY8K0345678',
    make: 'Buick',
    model: 'Encore GX',
    year: 2024,
    trim: 'Preferred',
    color: 'Red Quartz Tintcoat',
    mileage: 8,
    price: 28995,
    cost: 26500,
    daysOnLot: 5,
    status: 'available',
    images: ['/images/buick-encore-1.jpg'],
    dealershipId: 1
  }
];

const mockDashboardData = {
  inventoryPerformance: {
    usedTurn: { value: 5.3, trend: 'up', comparison: 'Avg 6.1' },
    inventoryAge: { value: 69, unit: 'days', trend: 'down', comparison: 'Over 90: 2' },
    priceToMarket: { value: 99.6, unit: '%', trend: 'stable', comparison: 'Over 100%: 0' },
    daysToSale: { value: 79, unit: 'days', trend: 'up', comparison: '90-Days Ago: 64' }
  },
  acquisition: {
    retail: { count: 7, projected: 5, actual: 6 },
    finance: { count: 43, projected: 35, actual: 38 },
    service: { count: 0, projected: 0, actual: 0 },
    network: { count: 0, projected: 0, actual: 0 }
  },
  sales: {
    totalClosed: 0,
    dealsPending: 0,
    topPerformers: [],
    dealsToday: 9,
    july: 127,
    thisMonth: {
      goal: 100,
      actual: 0,
      quote: 100,
      pace: 0
    }
  },
  operations: {
    frontlineDays: 43.1,
    avgInvestment: 50635,
    merchandisingChecklist: {
      notFrontlineReady: 37,
      noDescription: 75,
      photos: 14,
      noPrice: 7,
      noTrim: 0,
      stalePhotos: 4,
      needAppraisal: 1,
      needsReview: 1,
      safetyRecalls: 4
    }
  },
  realtimeActivity: [
    {
      id: 1,
      user: 'Bugha Donakan',
      action: 'commented on appraisal',
      target: '2023 RR with 155 miles',
      timestamp: new Date(Date.now() - 1000 * 60 * 5), // 5 minutes ago
      type: 'comment'
    },
    {
      id: 2,
      user: 'Kim Warner',
      action: 'commented on appraisal',
      target: '2023 Tundra with 390 miles',
      timestamp: new Date(Date.now() - 1000 * 60 * 15), // 15 minutes ago
      type: 'comment'
    },
    {
      id: 3,
      user: 'Bugha Donakan',
      action: 'commented on appraisal',
      target: '2026 RS with 21% miles',
      timestamp: new Date(Date.now() - 1000 * 60 * 30), // 30 minutes ago
      type: 'comment'
    },
    {
      id: 4,
      user: 'Someone',
      action: 'changed price for',
      target: '#07051 from $360000.00 to $340000',
      timestamp: new Date(Date.now() - 1000 * 60 * 45), // 45 minutes ago
      type: 'price_change'
    }
  ]
};

module.exports = {
  mockUsers,
  mockDealerships,
  mockInventory,
  mockDashboardData
};