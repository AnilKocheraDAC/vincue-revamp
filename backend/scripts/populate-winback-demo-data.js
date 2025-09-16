// Demo data population script for Win-Back Engine
// This creates realistic customer data to showcase the dashboard

const { executeQuery } = require('../config/database');

const demoCustomers = [
  {
    firstName: 'Sarah', lastName: 'Johnson', email: 'sarah.johnson@email.com',
    phone: '(555) 123-4567', income: 85000, creditScore: 720,
    vehicle: { make: 'Honda', model: 'Accord', year: 2022, price: 28500, monthlyPayment: 425 },
    monthsOwned: 18, currentValue: 22000, loanBalance: 18200
  },
  {
    firstName: 'Michael', lastName: 'Chen', email: 'mike.chen@email.com',
    phone: '(555) 234-5678', income: 95000, creditScore: 750,
    vehicle: { make: 'Toyota', model: 'Camry', year: 2021, price: 26800, monthlyPayment: 389 },
    monthsOwned: 24, currentValue: 20500, loanBalance: 14200
  },
  {
    firstName: 'Jennifer', lastName: 'Davis', email: 'jennifer.davis@email.com',
    phone: '(555) 345-6789', income: 72000, creditScore: 680,
    vehicle: { make: 'Nissan', model: 'Altima', year: 2022, price: 25200, monthlyPayment: 375 },
    monthsOwned: 15, currentValue: 21800, loanBalance: 19400
  },
  {
    firstName: 'Robert', lastName: 'Martinez', email: 'robert.martinez@email.com',
    phone: '(555) 456-7890', income: 110000, creditScore: 780,
    vehicle: { make: 'Ford', model: 'F-150', year: 2021, price: 42500, monthlyPayment: 625 },
    monthsOwned: 30, currentValue: 32000, loanBalance: 22800
  },
  {
    firstName: 'Lisa', lastName: 'Thompson', email: 'lisa.thompson@email.com',
    phone: '(555) 567-8901', income: 68000, creditScore: 690,
    vehicle: { make: 'Hyundai', model: 'Elantra', year: 2023, price: 22800, monthlyPayment: 335 },
    monthsOwned: 8, currentValue: 21200, loanBalance: 20100
  },
  {
    firstName: 'David', lastName: 'Wilson', email: 'david.wilson@email.com',
    phone: '(555) 678-9012', income: 125000, creditScore: 800,
    vehicle: { make: 'BMW', model: '330i', year: 2021, price: 45900, monthlyPayment: 695 },
    monthsOwned: 36, currentValue: 34500, loanBalance: 19200
  },
  {
    firstName: 'Amanda', lastName: 'Brown', email: 'amanda.brown@email.com',
    phone: '(555) 789-0123', income: 78000, creditScore: 710,
    vehicle: { make: 'Mazda', model: 'CX-5', year: 2022, price: 32400, monthlyPayment: 485 },
    monthsOwned: 20, currentValue: 26500, loanBalance: 21800
  },
  {
    firstName: 'James', lastName: 'Anderson', email: 'james.anderson@email.com',
    phone: '(555) 890-1234', income: 92000, creditScore: 735,
    vehicle: { make: 'Subaru', model: 'Outback', year: 2021, price: 35600, monthlyPayment: 520 },
    monthsOwned: 28, currentValue: 28200, loanBalance: 18500
  },
  {
    firstName: 'Jessica', lastName: 'Garcia', email: 'jessica.garcia@email.com',
    phone: '(555) 901-2345', income: 86000, creditScore: 725,
    vehicle: { make: 'Volkswagen', model: 'Jetta', year: 2022, price: 24800, monthlyPayment: 365 },
    monthsOwned: 14, currentValue: 21500, loanBalance: 19200
  },
  {
    firstName: 'Christopher', lastName: 'Lee', email: 'chris.lee@email.com',
    phone: '(555) 012-3456', income: 105000, creditScore: 760,
    vehicle: { make: 'Audi', model: 'A4', year: 2021, price: 41200, monthlyPayment: 595 },
    monthsOwned: 32, currentValue: 31800, loanBalance: 16900
  }
];

const campaignData = [
  {
    name: 'Spring Upgrade Special',
    type: 'seasonal_promotion',
    sent: 145,
    delivered: 138,
    opened: 72,
    clicked: 23,
    converted: 4,
    revenue: 48000,
    cost: 2800
  },
  {
    name: 'Equity Alert Campaign',
    type: 'equity_alert',
    sent: 89,
    delivered: 86,
    opened: 45,
    clicked: 18,
    converted: 3,
    revenue: 36000,
    cost: 1200
  },
  {
    name: 'Loyalty Rewards Program',
    type: 'loyalty_program',
    sent: 234,
    delivered: 225,
    opened: 95,
    clicked: 31,
    converted: 6,
    revenue: 72000,
    cost: 3500
  }
];

async function populateWinBackDemoData() {
  try {
    console.log('🚀 Starting Win-Back Engine demo data population...');

    // First, let's create customers and their purchase history
    for (let i = 0; i < demoCustomers.length; i++) {
      const customer = demoCustomers[i];
      
      console.log(`📝 Creating customer: ${customer.firstName} ${customer.lastName}`);
      
      // Insert customer
      const customerQuery = `
        INSERT INTO Customers (
          dealershipId, firstName, lastName, email, phone, 
          annualIncome, creditScore, communicationPreference, 
          lifetimeValue, createdAt
        ) 
        OUTPUT INSERTED.id
        VALUES (
          1, @firstName, @lastName, @email, @phone,
          @income, @creditScore, 'email',
          @lifetimeValue, DATEADD(MONTH, -@monthsOwned, GETDATE())
        )
      `;
      
      const customerResult = await executeQuery(customerQuery, {
        firstName: customer.firstName,
        lastName: customer.lastName,
        email: customer.email,
        phone: customer.phone,
        income: customer.income,
        creditScore: customer.creditScore,
        lifetimeValue: customer.vehicle.price,
        monthsOwned: customer.monthsOwned
      });
      
      const customerId = customerResult.recordset[0].id;
      
      // Create vehicle in inventory
      const vehicleQuery = `
        INSERT INTO Inventory (
          dealershipId, vin, make, model, year, trim, color,
          mileage, price, cost, daysOnLot, status, createdAt
        )
        OUTPUT INSERTED.id
        VALUES (
          1, @vin, @make, @model, @year, 'Standard', 'Various',
          @mileage, @price, @cost, 0, 'sold', DATEADD(MONTH, -@monthsOwned, GETDATE())
        )
      `;
      
      const vehicleResult = await executeQuery(vehicleQuery, {
        vin: `WIN${customerId}${Date.now().toString().slice(-6)}`,
        make: customer.vehicle.make,
        model: customer.vehicle.model,
        year: customer.vehicle.year,
        mileage: customer.monthsOwned * 1000 + Math.floor(Math.random() * 5000),
        price: customer.vehicle.price,
        cost: customer.vehicle.price * 0.85,
        monthsOwned: customer.monthsOwned
      });
      
      const vehicleId = vehicleResult.recordset[0].id;
      
      // Create purchase record
      const purchaseQuery = `
        INSERT INTO CustomerPurchases (
          customerId, dealershipId, vehicleId, purchaseDate,
          salePrice, monthlyPayment, loanTermMonths, financingType,
          financedAmount, downPayment, createdAt
        )
        OUTPUT INSERTED.id
        VALUES (
          @customerId, 1, @vehicleId, DATEADD(MONTH, -@monthsOwned, GETDATE()),
          @salePrice, @monthlyPayment, 60, 'loan',
          @financedAmount, @downPayment, DATEADD(MONTH, -@monthsOwned, GETDATE())
        )
      `;
      
      const downPayment = customer.vehicle.price * 0.1;
      const purchaseResult = await executeQuery(purchaseQuery, {
        customerId,
        vehicleId,
        monthsOwned: customer.monthsOwned,
        salePrice: customer.vehicle.price,
        monthlyPayment: customer.vehicle.monthlyPayment,
        financedAmount: customer.vehicle.price - downPayment,
        downPayment
      });
      
      const purchaseId = purchaseResult.recordset[0].id;
      
      // Create equity tracking
      const equityQuery = `
        INSERT INTO VehicleEquityTracking (
          vehicleId, customerId, purchaseId, currentMarketValue,
          tradeInValue, retailValue, loanBalance, estimatedMileage,
          conditionRating, dataSource, lastUpdated
        )
        VALUES (
          @vehicleId, @customerId, @purchaseId, @currentValue,
          @tradeValue, @retailValue, @loanBalance, @mileage,
          'good', 'KBB', GETDATE()
        )
      `;
      
      await executeQuery(equityQuery, {
        vehicleId,
        customerId,
        purchaseId,
        currentValue: customer.currentValue,
        tradeValue: customer.currentValue * 0.92,
        retailValue: customer.currentValue * 1.08,
        loanBalance: customer.loanBalance,
        mileage: customer.monthsOwned * 1000 + Math.floor(Math.random() * 5000)
      });
      
      // Create win-back opportunity for high-equity customers
      const equity = customer.currentValue - customer.loanBalance;
      if (equity > 2000) {
        const opportunityQuery = `
          INSERT INTO WinBackOpportunities (
            customerId, dealershipId, purchaseId, opportunityType,
            readinessScore, estimatedValue, currentVehicleEquity,
            identifiedAt, status, priority, expectedContactDate
          )
          VALUES (
            @customerId, 1, @purchaseId, 'equity_milestone',
            @readinessScore, @estimatedValue, @equity,
            DATEADD(DAY, -@daysAgo, GETDATE()), @status, @priority, 
            DATEADD(DAY, @followUpDays, GETDATE())
          )
        `;
        
        const readinessScore = Math.min(0.95, equity / 10000 + Math.random() * 0.2);
        const estimatedValue = equity * 0.15;
        const daysAgo = Math.floor(Math.random() * 14);
        const status = ['identified', 'contacted', 'engaged'][Math.floor(Math.random() * 3)];
        const priority = equity > 5000 ? 'high' : equity > 3000 ? 'medium' : 'low';
        
        await executeQuery(opportunityQuery, {
          customerId,
          purchaseId,
          readinessScore,
          estimatedValue,
          equity,
          daysAgo,
          status,
          priority,
          followUpDays: Math.floor(Math.random() * 7) + 1
        });
        
        console.log(`💰 Created opportunity for ${customer.firstName} - $${equity.toLocaleString()} equity`);
      }
      
      // Create some engagement history
      const engagementTypes = ['email', 'sms', 'call'];
      const responses = ['positive', 'neutral', 'no_response'];
      
      for (let j = 0; j < Math.floor(Math.random() * 4) + 1; j++) {
        const engagementQuery = `
          INSERT INTO CustomerEngagement (
            customerId, dealershipId, touchpointType, channel,
            messageContent, sentAt, responseType, engagementScore,
            automatedFlag
          )
          VALUES (
            @customerId, 1, @touchpointType, @channel,
            @message, DATEADD(DAY, -@daysAgo, GETDATE()),
            @responseType, @engagementScore, 1
          )
        `;
        
        const touchpointType = engagementTypes[Math.floor(Math.random() * engagementTypes.length)];
        const responseType = responses[Math.floor(Math.random() * responses.length)];
        const engagementScore = responseType === 'positive' ? 0.8 + Math.random() * 0.2 : 
                               responseType === 'neutral' ? 0.4 + Math.random() * 0.3 : 
                               Math.random() * 0.3;
        
        await executeQuery(engagementQuery, {
          customerId,
          touchpointType,
          channel: touchpointType,
          message: `Win-back campaign message about ${customer.vehicle.make} ${customer.vehicle.model}`,
          daysAgo: Math.floor(Math.random() * 30),
          responseType,
          engagementScore
        });
      }
    }
    
    // Create campaign data
    console.log('📊 Creating campaign performance data...');
    
    for (const campaign of campaignData) {
      const campaignQuery = `
        INSERT INTO WinBackCampaigns (
          dealershipId, campaignName, campaignType, status,
          startDate, triggerRules, messageTemplate, channel,
          createdBy, createdAt
        )
        OUTPUT INSERTED.id
        VALUES (
          1, @campaignName, @campaignType, 'active',
          DATEADD(DAY, -30, GETDATE()), '{}', 
          'Personalized win-back message', 'email', 1, DATEADD(DAY, -30, GETDATE())
        )
      `;
      
      const campaignResult = await executeQuery(campaignQuery, {
        campaignName: campaign.name,
        campaignType: campaign.type
      });
      
      const campaignId = campaignResult.recordset[0].id;
      
      // Create campaign performance records
      for (let i = 0; i < campaign.sent; i++) {
        const performanceQuery = `
          INSERT INTO CampaignPerformance (
            campaignId, customerId, sentAt, deliveredAt, openedAt,
            clickedAt, convertedAt, conversionValue, cost, channel
          )
          VALUES (
            @campaignId, @customerId, @sentAt, @deliveredAt, @openedAt,
            @clickedAt, @convertedAt, @conversionValue, @cost, 'email'
          )
        `;
        
        const customerId = Math.floor(Math.random() * demoCustomers.length) + 1;
        const sentAt = new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000);
        const delivered = i < campaign.delivered;
        const opened = delivered && i < campaign.opened;
        const clicked = opened && i < campaign.clicked;
        const converted = clicked && i < campaign.converted;
        
        await executeQuery(performanceQuery, {
          campaignId,
          customerId,
          sentAt,
          deliveredAt: delivered ? sentAt : null,
          openedAt: opened ? new Date(sentAt.getTime() + Math.random() * 60 * 60 * 1000) : null,
          clickedAt: clicked ? new Date(sentAt.getTime() + Math.random() * 120 * 60 * 1000) : null,
          convertedAt: converted ? new Date(sentAt.getTime() + Math.random() * 7 * 24 * 60 * 60 * 1000) : null,
          conversionValue: converted ? 12000 + Math.random() * 24000 : 0,
          cost: campaign.cost / campaign.sent
        });
      }
      
      console.log(`📈 Created campaign: ${campaign.name} - ${campaign.sent} sends, ${campaign.converted} conversions`);
    }
    
    console.log('✅ Win-Back Engine demo data population completed successfully!');
    console.log(`
    📊 Summary:
    - ${demoCustomers.length} customers created
    - ${demoCustomers.filter(c => (c.currentValue - c.loanBalance) > 2000).length} win-back opportunities
    - ${campaignData.length} campaigns with performance data
    - Total estimated revenue: $${campaignData.reduce((sum, c) => sum + c.revenue, 0).toLocaleString()}
    
    🎯 You can now visit http://localhost:3000/winback to see the dashboard with real data!
    `);
    
  } catch (error) {
    console.error('❌ Error populating demo data:', error);
    throw error;
  }
}

// Run the population script
if (require.main === module) {
  populateWinBackDemoData()
    .then(() => process.exit(0))
    .catch(error => {
      console.error('Script failed:', error);
      process.exit(1);
    });
}

module.exports = { populateWinBackDemoData };

