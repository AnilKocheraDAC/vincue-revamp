-- =====================================================
-- CUSTOMER WIN-BACK ENGINE DATABASE SCHEMA
-- Revolutionary Customer Retention System for VINCUE
-- =====================================================

-- Customer Purchase History and Lifecycle Tracking
CREATE TABLE CustomerPurchases (
    id INT IDENTITY(1,1) PRIMARY KEY,
    customerId INT NOT NULL,
    dealershipId INT NOT NULL,
    vehicleId INT NOT NULL,
    purchaseDate DATETIME NOT NULL,
    salePrice DECIMAL(10,2) NOT NULL,
    tradeInVehicleId INT NULL,
    tradeInValue DECIMAL(10,2) NULL,
    downPayment DECIMAL(10,2) NOT NULL DEFAULT 0,
    financedAmount DECIMAL(10,2) NOT NULL,
    monthlyPayment DECIMAL(10,2) NULL,
    loanTermMonths INT NULL,
    interestRate DECIMAL(5,2) NULL,
    financingType VARCHAR(50) NULL, -- 'loan', 'lease', 'cash'
    loanProvider VARCHAR(100) NULL,
    salesPersonId INT NULL,
    createdAt DATETIME DEFAULT GETDATE(),
    updatedAt DATETIME DEFAULT GETDATE(),
    
    FOREIGN KEY (customerId) REFERENCES Customers(id),
    FOREIGN KEY (dealershipId) REFERENCES Dealerships(id),
    FOREIGN KEY (vehicleId) REFERENCES Inventory(id),
    FOREIGN KEY (tradeInVehicleId) REFERENCES Inventory(id),
    FOREIGN KEY (salesPersonId) REFERENCES Users(id)
);

-- Customer Profile Extended Information
CREATE TABLE Customers (
    id INT IDENTITY(1,1) PRIMARY KEY,
    dealershipId INT NOT NULL,
    firstName VARCHAR(100) NOT NULL,
    lastName VARCHAR(100) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    phone VARCHAR(20) NULL,
    address VARCHAR(255) NULL,
    city VARCHAR(100) NULL,
    state VARCHAR(50) NULL,
    zipCode VARCHAR(10) NULL,
    dateOfBirth DATE NULL,
    occupation VARCHAR(100) NULL,
    annualIncome DECIMAL(12,2) NULL,
    creditScore INT NULL,
    familySize INT NULL,
    maritalStatus VARCHAR(20) NULL,
    communicationPreference VARCHAR(20) DEFAULT 'email', -- 'email', 'sms', 'phone', 'mail'
    marketingOptIn BIT DEFAULT 1,
    loyaltyTier VARCHAR(20) DEFAULT 'standard', -- 'standard', 'silver', 'gold', 'platinum'
    lifetimeValue DECIMAL(12,2) DEFAULT 0,
    createdAt DATETIME DEFAULT GETDATE(),
    updatedAt DATETIME DEFAULT GETDATE(),
    
    FOREIGN KEY (dealershipId) REFERENCES Dealerships(id)
);

-- Vehicle Equity and Value Tracking
CREATE TABLE VehicleEquityTracking (
    id INT IDENTITY(1,1) PRIMARY KEY,
    vehicleId INT NOT NULL,
    customerId INT NOT NULL,
    purchaseId INT NOT NULL,
    currentMarketValue DECIMAL(10,2) NOT NULL,
    tradeInValue DECIMAL(10,2) NOT NULL,
    retailValue DECIMAL(10,2) NOT NULL,
    loanBalance DECIMAL(10,2) NULL,
    equityAmount AS (currentMarketValue - ISNULL(loanBalance, 0)) PERSISTED,
    estimatedMileage INT NULL,
    conditionRating VARCHAR(20) DEFAULT 'good', -- 'excellent', 'good', 'fair', 'poor'
    marketTrend VARCHAR(20) NULL, -- 'increasing', 'stable', 'decreasing'
    seasonalFactor DECIMAL(3,2) DEFAULT 1.0,
    dataSource VARCHAR(50) NOT NULL, -- 'KBB', 'Edmunds', 'NADA', 'Manual'
    lastUpdated DATETIME DEFAULT GETDATE(),
    
    FOREIGN KEY (vehicleId) REFERENCES Inventory(id),
    FOREIGN KEY (customerId) REFERENCES Customers(id),
    FOREIGN KEY (purchaseId) REFERENCES CustomerPurchases(id)
);

-- Customer Engagement and Communication History
CREATE TABLE CustomerEngagement (
    id INT IDENTITY(1,1) PRIMARY KEY,
    customerId INT NOT NULL,
    dealershipId INT NOT NULL,
    campaignId INT NULL,
    touchpointType VARCHAR(50) NOT NULL, -- 'email', 'sms', 'call', 'mail', 'visit', 'service'
    channel VARCHAR(50) NOT NULL,
    messageContent TEXT NULL,
    subject VARCHAR(255) NULL,
    sentAt DATETIME NOT NULL,
    deliveredAt DATETIME NULL,
    openedAt DATETIME NULL,
    clickedAt DATETIME NULL,
    respondedAt DATETIME NULL,
    responseType VARCHAR(50) NULL, -- 'positive', 'negative', 'neutral', 'appointment', 'unsubscribe'
    engagementScore DECIMAL(3,2) DEFAULT 0, -- 0-1 scale
    automatedFlag BIT DEFAULT 0,
    staffMemberId INT NULL,
    notes TEXT NULL,
    createdAt DATETIME DEFAULT GETDATE(),
    
    FOREIGN KEY (customerId) REFERENCES Customers(id),
    FOREIGN KEY (dealershipId) REFERENCES Dealerships(id),
    FOREIGN KEY (staffMemberId) REFERENCES Users(id)
);

-- Win-Back Opportunities and Campaigns
CREATE TABLE WinBackOpportunities (
    id INT IDENTITY(1,1) PRIMARY KEY,
    customerId INT NOT NULL,
    dealershipId INT NOT NULL,
    purchaseId INT NOT NULL,
    opportunityType VARCHAR(50) NOT NULL, -- 'equity_milestone', 'lease_expiration', 'loan_payoff', 'life_event', 'market_opportunity'
    readinessScore DECIMAL(3,2) NOT NULL, -- 0-1 probability score
    estimatedValue DECIMAL(10,2) NULL, -- Expected profit from win-back
    currentVehicleEquity DECIMAL(10,2) NULL,
    recommendedVehicleType VARCHAR(100) NULL,
    recommendedPriceRange VARCHAR(50) NULL,
    triggerCriteria JSON NULL, -- Store complex trigger rules
    identifiedAt DATETIME NOT NULL,
    lastActionDate DATETIME NULL,
    status VARCHAR(20) DEFAULT 'identified', -- 'identified', 'contacted', 'engaged', 'converted', 'lost', 'dormant'
    priority VARCHAR(20) DEFAULT 'medium', -- 'low', 'medium', 'high', 'urgent'
    assignedTo INT NULL,
    expectedContactDate DATETIME NULL,
    conversionProbability DECIMAL(3,2) NULL,
    notes TEXT NULL,
    createdAt DATETIME DEFAULT GETDATE(),
    updatedAt DATETIME DEFAULT GETDATE(),
    
    FOREIGN KEY (customerId) REFERENCES Customers(id),
    FOREIGN KEY (dealershipId) REFERENCES Dealerships(id),
    FOREIGN KEY (purchaseId) REFERENCES CustomerPurchases(id),
    FOREIGN KEY (assignedTo) REFERENCES Users(id)
);

-- Campaign Management and Automation
CREATE TABLE WinBackCampaigns (
    id INT IDENTITY(1,1) PRIMARY KEY,
    dealershipId INT NOT NULL,
    campaignName VARCHAR(255) NOT NULL,
    campaignType VARCHAR(50) NOT NULL, -- 'equity_alert', 'upgrade_offer', 'loyalty_program', 'seasonal_promotion'
    targetSegment VARCHAR(100) NULL, -- Customer segment criteria
    status VARCHAR(20) DEFAULT 'draft', -- 'draft', 'active', 'paused', 'completed', 'archived'
    startDate DATETIME NULL,
    endDate DATETIME NULL,
    triggerRules JSON NOT NULL, -- Complex trigger logic
    messageTemplate TEXT NOT NULL,
    subjectTemplate VARCHAR(255) NULL,
    channel VARCHAR(50) NOT NULL, -- 'email', 'sms', 'mail', 'phone', 'multi-channel'
    frequency VARCHAR(50) DEFAULT 'once', -- 'once', 'weekly', 'monthly', 'triggered'
    maxContacts INT DEFAULT 3,
    cooldownPeriodDays INT DEFAULT 30,
    personalizeContent BIT DEFAULT 1,
    abtestEnabled BIT DEFAULT 0,
    abtestVariations JSON NULL,
    budgetLimit DECIMAL(10,2) NULL,
    costPerContact DECIMAL(6,2) DEFAULT 0,
    expectedROI DECIMAL(5,2) NULL,
    createdBy INT NOT NULL,
    createdAt DATETIME DEFAULT GETDATE(),
    updatedAt DATETIME DEFAULT GETDATE(),
    
    FOREIGN KEY (dealershipId) REFERENCES Dealerships(id),
    FOREIGN KEY (createdBy) REFERENCES Users(id)
);

-- Campaign Performance Tracking
CREATE TABLE CampaignPerformance (
    id INT IDENTITY(1,1) PRIMARY KEY,
    campaignId INT NOT NULL,
    customerId INT NOT NULL,
    sentAt DATETIME NOT NULL,
    deliveredAt DATETIME NULL,
    openedAt DATETIME NULL,
    clickedAt DATETIME NULL,
    convertedAt DATETIME NULL,
    conversionType VARCHAR(50) NULL, -- 'appointment', 'visit', 'purchase', 'call', 'inquiry'
    conversionValue DECIMAL(10,2) NULL,
    cost DECIMAL(8,2) DEFAULT 0,
    channel VARCHAR(50) NOT NULL,
    abTestVariation VARCHAR(50) NULL,
    deviceType VARCHAR(20) NULL,
    location VARCHAR(100) NULL,
    referenceCode VARCHAR(50) NULL,
    
    FOREIGN KEY (campaignId) REFERENCES WinBackCampaigns(id),
    FOREIGN KEY (customerId) REFERENCES Customers(id)
);

-- Market Data and Vehicle Valuations
CREATE TABLE VehicleMarketData (
    id INT IDENTITY(1,1) PRIMARY KEY,
    make VARCHAR(50) NOT NULL,
    model VARCHAR(100) NOT NULL,
    year INT NOT NULL,
    trim VARCHAR(100) NULL,
    bodyStyle VARCHAR(50) NULL,
    region VARCHAR(100) DEFAULT 'national',
    averageTradeValue DECIMAL(10,2) NOT NULL,
    averageRetailValue DECIMAL(10,2) NOT NULL,
    averagePrivatePartyValue DECIMAL(10,2) NOT NULL,
    demandIndex DECIMAL(3,2) DEFAULT 1.0, -- Market demand multiplier
    supplyIndex DECIMAL(3,2) DEFAULT 1.0, -- Market supply factor
    trendDirection VARCHAR(20) NULL, -- 'up', 'down', 'stable'
    seasonalFactor DECIMAL(3,2) DEFAULT 1.0,
    dataSource VARCHAR(50) NOT NULL,
    effectiveDate DATE NOT NULL,
    expirationDate DATE NULL,
    lastUpdated DATETIME DEFAULT GETDATE(),
    
    INDEX IX_VehicleMarketData_Make_Model_Year (make, model, year),
    INDEX IX_VehicleMarketData_EffectiveDate (effectiveDate)
);

-- Customer Lifecycle Events
CREATE TABLE CustomerLifecycleEvents (
    id INT IDENTITY(1,1) PRIMARY KEY,
    customerId INT NOT NULL,
    eventType VARCHAR(50) NOT NULL, -- 'purchase', 'service', 'inquiry', 'referral', 'complaint', 'life_change'
    eventDate DATETIME NOT NULL,
    description VARCHAR(500) NULL,
    impact VARCHAR(20) NULL, -- 'positive', 'negative', 'neutral'
    source VARCHAR(50) NULL, -- 'sales', 'service', 'social_media', 'survey', 'third_party'
    metadata JSON NULL, -- Store additional event-specific data
    followUpRequired BIT DEFAULT 0,
    followUpDate DATETIME NULL,
    assignedTo INT NULL,
    createdAt DATETIME DEFAULT GETDATE(),
    
    FOREIGN KEY (customerId) REFERENCES Customers(id),
    FOREIGN KEY (assignedTo) REFERENCES Users(id)
);

-- =====================================================
-- INDEXES FOR PERFORMANCE OPTIMIZATION
-- =====================================================

-- Customer purchase history lookups
CREATE INDEX IX_CustomerPurchases_Customer ON CustomerPurchases(customerId, purchaseDate);
CREATE INDEX IX_CustomerPurchases_Dealership ON CustomerPurchases(dealershipId, purchaseDate);

-- Equity tracking performance
CREATE INDEX IX_VehicleEquityTracking_Customer ON VehicleEquityTracking(customerId, lastUpdated);
CREATE INDEX IX_VehicleEquityTracking_Equity ON VehicleEquityTracking(equityAmount, lastUpdated);

-- Engagement analysis
CREATE INDEX IX_CustomerEngagement_Customer_Date ON CustomerEngagement(customerId, sentAt);
CREATE INDEX IX_CustomerEngagement_Campaign ON CustomerEngagement(campaignId, sentAt);

-- Opportunity management
CREATE INDEX IX_WinBackOpportunities_ReadinessScore ON WinBackOpportunities(readinessScore DESC, status);
CREATE INDEX IX_WinBackOpportunities_Status ON WinBackOpportunities(status, priority, identifiedAt);

-- =====================================================
-- VIEWS FOR BUSINESS INTELLIGENCE
-- =====================================================

-- Customer equity summary view
CREATE VIEW vw_CustomerEquitySummary AS
SELECT 
    c.id AS customerId,
    c.firstName + ' ' + c.lastName AS customerName,
    c.email,
    cp.purchaseDate,
    cp.vehicleId,
    i.year,
    i.make,
    i.model,
    vet.currentMarketValue,
    vet.loanBalance,
    vet.equityAmount,
    vet.lastUpdated AS equityLastUpdated,
    DATEDIFF(MONTH, cp.purchaseDate, GETDATE()) AS monthsOwned,
    c.lifetimeValue,
    c.loyaltyTier
FROM Customers c
JOIN CustomerPurchases cp ON c.id = cp.customerId
JOIN Inventory i ON cp.vehicleId = i.id
LEFT JOIN VehicleEquityTracking vet ON cp.id = vet.purchaseId
WHERE cp.purchaseDate = (
    SELECT MAX(purchaseDate) 
    FROM CustomerPurchases cp2 
    WHERE cp2.customerId = c.id
);

-- Win-back opportunity dashboard view
CREATE VIEW vw_WinBackDashboard AS
SELECT 
    wbo.id AS opportunityId,
    c.firstName + ' ' + c.lastName AS customerName,
    c.email,
    c.phone,
    wbo.opportunityType,
    wbo.readinessScore,
    wbo.estimatedValue,
    wbo.currentVehicleEquity,
    wbo.status,
    wbo.priority,
    wbo.identifiedAt,
    wbo.expectedContactDate,
    DATEDIFF(DAY, wbo.identifiedAt, GETDATE()) AS daysIdentified,
    CASE 
        WHEN wbo.expectedContactDate < GETDATE() THEN 1 
        ELSE 0 
    END AS overdue,
    assigned_user.firstName + ' ' + assigned_user.lastName AS assignedToName
FROM WinBackOpportunities wbo
JOIN Customers c ON wbo.customerId = c.id
LEFT JOIN Users assigned_user ON wbo.assignedTo = assigned_user.id
WHERE wbo.status IN ('identified', 'contacted', 'engaged');

-- Campaign performance summary view
CREATE VIEW vw_CampaignPerformanceSummary AS
SELECT 
    wbc.id AS campaignId,
    wbc.campaignName,
    wbc.campaignType,
    wbc.channel,
    COUNT(cp.id) AS totalSent,
    COUNT(cp.deliveredAt) AS totalDelivered,
    COUNT(cp.openedAt) AS totalOpened,
    COUNT(cp.clickedAt) AS totalClicked,
    COUNT(cp.convertedAt) AS totalConverted,
    SUM(cp.conversionValue) AS totalRevenue,
    SUM(cp.cost) AS totalCost,
    CASE 
        WHEN COUNT(cp.id) > 0 
        THEN CAST(COUNT(cp.deliveredAt) AS FLOAT) / COUNT(cp.id) * 100 
        ELSE 0 
    END AS deliveryRate,
    CASE 
        WHEN COUNT(cp.deliveredAt) > 0 
        THEN CAST(COUNT(cp.openedAt) AS FLOAT) / COUNT(cp.deliveredAt) * 100 
        ELSE 0 
    END AS openRate,
    CASE 
        WHEN COUNT(cp.openedAt) > 0 
        THEN CAST(COUNT(cp.clickedAt) AS FLOAT) / COUNT(cp.openedAt) * 100 
        ELSE 0 
    END AS clickThroughRate,
    CASE 
        WHEN COUNT(cp.id) > 0 
        THEN CAST(COUNT(cp.convertedAt) AS FLOAT) / COUNT(cp.id) * 100 
        ELSE 0 
    END AS conversionRate,
    CASE 
        WHEN SUM(cp.cost) > 0 
        THEN SUM(cp.conversionValue) / SUM(cp.cost) 
        ELSE 0 
    END AS ROI
FROM WinBackCampaigns wbc
LEFT JOIN CampaignPerformance cp ON wbc.id = cp.campaignId
GROUP BY wbc.id, wbc.campaignName, wbc.campaignType, wbc.channel;

-- =====================================================
-- STORED PROCEDURES FOR COMMON OPERATIONS
-- =====================================================

-- Update vehicle equity based on market data
CREATE PROCEDURE sp_UpdateVehicleEquity
    @vehicleId INT = NULL,
    @customerId INT = NULL
AS
BEGIN
    SET NOCOUNT ON;
    
    UPDATE vet
    SET 
        vet.currentMarketValue = vmd.averageTradeValue,
        vet.tradeInValue = vmd.averageTradeValue,
        vet.retailValue = vmd.averageRetailValue,
        vet.lastUpdated = GETDATE()
    FROM VehicleEquityTracking vet
    JOIN Inventory i ON vet.vehicleId = i.id
    JOIN VehicleMarketData vmd ON i.make = vmd.make 
        AND i.model = vmd.model 
        AND i.year = vmd.year
    WHERE (@vehicleId IS NULL OR vet.vehicleId = @vehicleId)
        AND (@customerId IS NULL OR vet.customerId = @customerId)
        AND vmd.effectiveDate <= GETDATE()
        AND (vmd.expirationDate IS NULL OR vmd.expirationDate >= GETDATE());
END;

-- Identify new win-back opportunities
CREATE PROCEDURE sp_IdentifyWinBackOpportunities
    @dealershipId INT
AS
BEGIN
    SET NOCOUNT ON;
    
    -- Insert new equity milestone opportunities
    INSERT INTO WinBackOpportunities (
        customerId, dealershipId, purchaseId, opportunityType, 
        readinessScore, estimatedValue, currentVehicleEquity, 
        identifiedAt, expectedContactDate
    )
    SELECT 
        c.id,
        @dealershipId,
        cp.id,
        'equity_milestone',
        CASE 
            WHEN vet.equityAmount >= 5000 THEN 0.8
            WHEN vet.equityAmount >= 3000 THEN 0.6
            WHEN vet.equityAmount >= 1000 THEN 0.4
            ELSE 0.2
        END,
        vet.equityAmount * 0.15, -- Estimated profit margin
        vet.equityAmount,
        GETDATE(),
        DATEADD(DAY, 7, GETDATE())
    FROM Customers c
    JOIN CustomerPurchases cp ON c.id = cp.customerId
    JOIN VehicleEquityTracking vet ON cp.id = vet.purchaseId
    WHERE cp.dealershipId = @dealershipId
        AND vet.equityAmount > 1000
        AND DATEDIFF(MONTH, cp.purchaseDate, GETDATE()) >= 12
        AND NOT EXISTS (
            SELECT 1 FROM WinBackOpportunities wbo 
            WHERE wbo.customerId = c.id 
                AND wbo.opportunityType = 'equity_milestone'
                AND wbo.status IN ('identified', 'contacted', 'engaged')
        );
END;

