import React, { useState } from 'react';
import styled from 'styled-components';
import { useQuery } from 'react-query';
import { useAuth } from '../hooks/useAuth';
import api from '../services/api';
import DashboardCard from '../components/DashboardCard';
import ActivityFeed from '../components/ActivityFeed';
import LoadingSpinner from '../components/LoadingSpinner';
import { 
  TrendingUp, 
  CheckSquare, 
  Package, 
  Store,
  Target,
  Users
} from 'lucide-react';

const DashboardContainer = styled.div`
  /* No flex layout, normal stacking */
`;

// Inventory Performance container with background
const InventoryPerformanceContainer = styled.div`
  background: #e6f3ff;
  border-radius: 12px;
  padding: 24px;
  margin-bottom: 32px;
  position: relative;
  display: flex;
  gap: 24px;
`;

// Left sidebar with dashboard view icons inside the container
const PerformanceIconSidebar = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  width: 50px;
  flex-shrink: 0;
`;

const PerformanceIcon = styled.button`
  width: 40px;
  height: 40px;
  border: none;
  background: ${props => props.isActive ? '#007bff' : 'rgba(255, 255, 255, 0.8)'};
  color: ${props => props.isActive ? 'white' : '#6c757d'};
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s ease;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);

  &:hover {
    background: ${props => props.isActive ? '#0056b3' : 'white'};
    color: ${props => props.isActive ? 'white' : '#495057'};
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.15);
  }

  svg {
    width: 20px;
    height: 20px;
  }
`;

const PerformanceContent = styled.div`
  flex: 1;
`;

// Acquisitions Section Styles
const AcquisitionsSection = styled.div`
  background: #1a1a1a;
  color: white;
  border-radius: 12px;
  margin-bottom: 32px;
  overflow: hidden;
`;

const AcquisitionsHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 24px;
  background: #1a1a1a;
  border-bottom: 1px solid #333;
`;

const AcquisitionsTitle = styled.h2`
  font-size: 20px;
  font-weight: 600;
  color: white;
  margin: 0;
`;

const AcquisitionsNavigation = styled.div`
  display: flex;
  gap: 24px;
`;

const AcquisitionsNavItem = styled.a`
  color: #4da6ff;
  text-decoration: none;
  font-size: 14px;
  font-weight: 500;
  transition: color 0.2s ease;

  &:hover {
    color: #66b3ff;
    text-decoration: underline;
  }
`;

const AcquisitionsContent = styled.div`
  padding: 24px;
  background: #e9ecef;
  color: #212529;
`;

const AcquisitionsGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr 2fr 1fr;
  gap: 20px;
  margin-bottom: 20px;
`;

const AcquisitionsBottomGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
  margin-bottom: 24px;
`;

const AcquisitionCard = styled.div`
  background: white;
  border: 1px solid #e1e5e9;
  border-radius: 8px;
  padding: 20px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
`;

const AcquisitionCardTitle = styled.h3`
  font-size: 14px;
  font-weight: 500;
  color: #6c757d;
  margin: 0 0 12px 0;
  text-transform: uppercase;
`;

const AcquisitionCardValue = styled.div`
  font-size: 32px;
  font-weight: 700;
  color: #212529;
  margin-bottom: 16px;
`;

const AcquisitionCardDetails = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

const AcquisitionDetail = styled.div`
  font-size: 12px;
  color: #6c757d;
`;

const StockLevelsChart = styled.div`
  margin-top: 16px;
`;

const ChartBar = styled.div`
  width: 24px;
  height: ${props => props.height};
  background: ${props => props.color};
  border-radius: 2px;
  position: relative;
  
  &::after {
    content: '';
    position: absolute;
    bottom: -20px;
    left: 50%;
    transform: translateX(-50%) rotate(-45deg);
    font-size: 10px;
    color: #6c757d;
    white-space: nowrap;
  }
`;

const GaugeContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-top: 16px;
`;

const GaugeChart = styled.div`
  width: 80px;
  height: 80px;
  border-radius: 50%;
  border: 8px solid #e9ecef;
  border-top: 8px solid #dc3545;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  margin-bottom: 16px;
`;

const GaugeValue = styled.div`
  font-size: 16px;
  font-weight: 700;
  color: #212529;
`;

const GaugeLabels = styled.div`
  display: flex;
  gap: 20px;
  text-align: center;
`;

const GaugeLabel = styled.div`
  font-size: 12px;
  color: #6c757d;
`;

const GaugeGoal = styled.div`
  font-size: 20px;
  font-weight: 700;
  color: #212529;
  text-align: center;
  margin-top: 8px;
`;

const RecentSection = styled.div`
  margin-top: 24px;
`;

const RecentTitle = styled.h3`
  font-size: 16px;
  font-weight: 600;
  color: #212529;
  margin: 0 0 16px 0;
`;

const RecentVehicles = styled.div`
  display: flex;
  gap: 16px;
  flex-wrap: wrap;
`;

const VehicleItem = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  background: white;
  border: 1px solid #e1e5e9;
  border-radius: 50px;
  padding: 8px 16px;
  min-width: 140px;
  max-width: 160px;
`;

const VehicleImage = styled.img`
  width: 32px;
  height: 32px;
  border-radius: 50%;
  object-fit: cover;
  flex-shrink: 0;
`;

const VehicleIcon = styled.div`
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: #f8f9fa;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 16px;
  flex-shrink: 0;
`;

const VehicleInfo = styled.div`
  display: flex;
  flex-direction: column;
`;

const VehicleName = styled.div`
  font-size: 14px;
  font-weight: 600;
  color: #212529;
`;

const VehicleDate = styled.div`
  font-size: 12px;
  color: #6c757d;
`;

// Sales Section Styles - Similar to Acquisitions
const SalesSection = styled.div`
  background: #1a1a1a;
  color: white;
  border-radius: 12px;
  margin-bottom: 32px;
  overflow: hidden;
`;

const SalesHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 24px;
  background: #1a1a1a;
  border-bottom: 1px solid #333;
`;

const SalesTitle = styled.h2`
  font-size: 20px;
  font-weight: 600;
  color: white;
  margin: 0;
`;

const SalesNavigation = styled.div`
  display: flex;
  gap: 24px;
`;

const SalesNavItem = styled.a`
  color: #4da6ff;
  text-decoration: none;
  font-size: 14px;
  font-weight: 500;
  transition: color 0.2s ease;

  &:hover {
    color: #66b3ff;
    text-decoration: underline;
  }
`;

const SalesContent = styled.div`
  padding: 24px;
  background: #e9ecef;
  color: #212529;
`;

const SalesGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr 1fr 1fr;
  gap: 20px;
  margin-bottom: 24px;
`;

const SalesCard = styled.div`
  background: white;
  border: 1px solid #e1e5e9;
  border-radius: 8px;
  padding: 20px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
`;

const SalesCardTitle = styled.h3`
  font-size: 14px;
  font-weight: 500;
  color: #6c757d;
  margin: 0 0 12px 0;
  text-transform: uppercase;
`;

const SalesCardValue = styled.div`
  font-size: 32px;
  font-weight: 700;
  color: #212529;
  margin-bottom: 16px;
`;

const SalesCardSubtitle = styled.div`
  font-size: 12px;
  color: #6c757d;
  margin-bottom: 4px;
`;

const SalesCardSubValue = styled.div`
  font-size: 20px;
  font-weight: 600;
  color: #212529;
`;

const SalesNoData = styled.div`
  font-size: 14px;
  color: #6c757d;
  font-style: italic;
  text-align: center;
  padding: 20px 0;
`;

const SalesGaugeContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-top: 16px;
`;

const SalesGaugeChart = styled.div`
  width: 80px;
  height: 80px;
  border-radius: 50%;
  border: 8px solid #e9ecef;
  border-top: 8px solid #dc3545;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  margin-bottom: 16px;
`;

const SalesGaugeValue = styled.div`
  font-size: 16px;
  font-weight: 700;
  color: #212529;
`;

const SalesGaugeLabels = styled.div`
  display: flex;
  gap: 20px;
`;

const SalesGaugeInfo = styled.div`
  text-align: center;
`;

const SalesGaugeLabel = styled.div`
  font-size: 12px;
  color: #6c757d;
  margin-bottom: 4px;
`;

const SalesGaugeNumber = styled.div`
  font-size: 16px;
  font-weight: 600;
  color: #212529;
`;

const SalesRecentSection = styled.div`
  margin-top: 24px;
`;

const SalesRecentTitle = styled.h3`
  font-size: 16px;
  font-weight: 600;
  color: #212529;
  margin: 0 0 16px 0;
`;

const SalesRecentVehicles = styled.div`
  display: flex;
  gap: 16px;
  flex-wrap: wrap;
`;

const SalesVehicleItem = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  background: white;
  border: 1px solid #e1e5e9;
  border-radius: 50px;
  padding: 8px 16px;
  min-width: 140px;
  max-width: 160px;
`;

const SalesVehicleIcon = styled.div`
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: #6c757d;
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 16px;
  flex-shrink: 0;
`;

const SalesVehicleInfo = styled.div`
  display: flex;
  flex-direction: column;
`;

const SalesVehicleName = styled.div`
  font-size: 14px;
  font-weight: 600;
  color: #212529;
`;

const SalesVehicleDate = styled.div`
  font-size: 12px;
  color: #6c757d;
`;

// Operations & Merchandising Section Styles
const OperationsSection = styled.div`
  background: #1a1a1a;
  color: white;
  border-radius: 12px;
  margin-bottom: 32px;
  overflow: hidden;
`;

const OperationsHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 24px;
  background: #1a1a1a;
  border-bottom: 1px solid #333;
`;

const OperationsTitle = styled.h2`
  font-size: 20px;
  font-weight: 600;
  color: white;
  margin: 0;
`;

const OperationsNavigation = styled.div`
  display: flex;
  gap: 24px;
`;

const OperationsNavItem = styled.a`
  color: #4da6ff;
  text-decoration: none;
  font-size: 14px;
  font-weight: 500;
  transition: color 0.2s ease;

  &:hover {
    color: #66b3ff;
    text-decoration: underline;
  }
`;

const OperationsContent = styled.div`
  padding: 24px;
  background: #e9ecef;
  color: #212529;
`;

const OperationsGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr 1fr 1fr;
  gap: 20px;
  margin-bottom: 24px;
`;

const OperationsBottomGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 20px;
`;

const OperationsCard = styled.div`
  background: white;
  border: 1px solid #e1e5e9;
  border-radius: 8px;
  padding: 20px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
`;

const OperationsCardTitle = styled.h3`
  font-size: 14px;
  font-weight: 500;
  color: #6c757d;
  margin: 0 0 12px 0;
  text-transform: uppercase;
`;

const OperationsCardValue = styled.div`
  font-size: 32px;
  font-weight: 700;
  color: #212529;
  margin-bottom: 16px;
`;

const OperationsCardDetails = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

const OperationsDetail = styled.div`
  font-size: 12px;
  color: #6c757d;
`;

const MerchandisingList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const MerchandisingItem = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 4px 0;
`;

const MerchandisingIcon = styled.div`
  width: 16px;
  height: 16px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 10px;
  color: white;
  flex-shrink: 0;
  background: ${props => props.error ? '#dc3545' : props.success ? '#28a745' : '#6c757d'};
`;

const MerchandisingText = styled.div`
  font-size: 12px;
  color: #212529;
  flex: 1;
`;

const MerchandisingCount = styled.div`
  font-size: 12px;
  font-weight: 600;
  color: ${props => props.error ? 'white' : '#212529'};
  background: ${props => props.error ? '#dc3545' : 'transparent'};
  padding: ${props => props.error ? '2px 6px' : '0'};
  border-radius: ${props => props.error ? '10px' : '0'};
  min-width: 20px;
  text-align: center;
`;

const PricingSection = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 16px;
`;

const PricingIcon = styled.div`
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: #dc3545;
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 16px;
  font-weight: bold;
`;

const PricingLabel = styled.div`
  font-size: 14px;
  font-weight: 600;
  color: #212529;
`;

const OnlineSection = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 16px;
`;

const OnlineIcons = styled.div`
  display: flex;
  gap: 4px;
`;

const OnlineIcon = styled.div`
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: ${props => props.success ? '#28a745' : props.error ? '#dc3545' : '#6c757d'};
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 10px;
`;

const OnlineLabel = styled.div`
  font-size: 14px;
  font-weight: 600;
  color: #212529;
`;

const TasksSection = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`;

const TasksIcon = styled.div`
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: #28a745;
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 16px;
  font-weight: bold;
`;

const TasksLabel = styled.div`
  font-size: 14px;
  font-weight: 600;
  color: #212529;
`;

const OperationsChartCard = styled.div`
  background: white;
  border: 1px solid #e1e5e9;
  border-radius: 8px;
  padding: 20px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
`;

const OperationsChartTabs = styled.div`
  display: flex;
  gap: 16px;
  margin-bottom: 16px;
`;

const OperationsTab = styled.button`
  background: ${props => props.active ? '#4da6ff' : 'transparent'};
  color: ${props => props.active ? 'white' : '#6c757d'};
  border: 1px solid ${props => props.active ? '#4da6ff' : '#e1e5e9'};
  border-radius: 4px;
  padding: 6px 12px;
  font-size: 12px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    background: ${props => props.active ? '#0056b3' : '#f8f9fa'};
  }
`;

const OperationsChartTitle = styled.h4`
  font-size: 14px;
  font-weight: 600;
  color: #212529;
  margin: 0 0 16px 0;
`;

const PriceToMarketChart = styled.div`
  margin-top: 16px;
`;

const ChartBars = styled.div`
  display: flex;
  gap: 8px;
  align-items: end;
  height: 120px;
  margin-bottom: 8px;
`;

const PriceBar = styled.div`
  width: 32px;
  height: ${props => props.height};
  background: ${props => props.color};
  border-radius: 2px;
  position: relative;
`;

const ChartLabels = styled.div`
  display: flex;
  gap: 8px;
`;

const ChartLabel = styled.div`
  width: 32px;
  font-size: 10px;
  color: #6c757d;
  text-align: center;
`;

// Competitive Strategy Section Styles
const CompetitiveSection = styled.div`
  background: #1a1a1a;
  color: white;
  border-radius: 12px;
  margin-bottom: 32px;
  overflow: hidden;
`;

const CompetitiveHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 24px;
  background: #1a1a1a;
  border-bottom: 1px solid #333;
`;

const CompetitiveTitle = styled.h2`
  font-size: 20px;
  font-weight: 600;
  color: white;
  margin: 0;
`;

const CompetitiveContent = styled.div`
  padding: 24px;
  background: #e9ecef;
  color: #212529;
`;

const CompetitiveGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
`;

const CompetitiveCard = styled.div`
  background: white;
  border: 1px solid #e1e5e9;
  border-radius: 8px;
  padding: 20px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
`;

const CompetitiveCardTitle = styled.h3`
  font-size: 14px;
  font-weight: 500;
  color: #6c757d;
  margin: 0 0 12px 0;
  text-transform: uppercase;
`;

const CompetitiveCardValue = styled.div`
  font-size: 32px;
  font-weight: 700;
  color: #212529;
  margin-bottom: 16px;
`;

const CompetitiveDetails = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

const CompetitiveDetail = styled.div`
  font-size: 12px;
  color: #6c757d;
`;

const CompetitorsList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  max-height: 400px;
  overflow-y: auto;
`;

const CompetitorItem = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 8px 0;
  border-bottom: 1px solid #f8f9fa;

  &:last-child {
    border-bottom: none;
  }
`;

const CompetitorIcon = styled.div`
  width: 16px;
  height: 16px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  font-weight: bold;
  flex-shrink: 0;
  color: ${props => props.up ? '#28a745' : props.down ? '#dc3545' : '#6c757d'};
  background: ${props => props.up ? '#d4edda' : props.down ? '#f8d7da' : '#f8f9fa'};
`;

const CompetitorName = styled.div`
  font-size: 12px;
  color: #212529;
  flex: 1;
`;

const CompetitorCounts = styled.div`
  display: flex;
  gap: 8px;
`;

const CompetitorCount = styled.div`
  font-size: 12px;
  font-weight: 600;
  color: ${props => props.success ? '#28a745' : '#212529'};
  min-width: 20px;
  text-align: center;
`;

const VehicleGaugeContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-top: 16px;
`;

const VehicleGauge = styled.div`
  width: 80px;
  height: 80px;
  border-radius: 50%;
  border: 8px solid #e9ecef;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  position: relative;
  margin-bottom: 12px;
`;

const GaugeIndicator = styled.div`
  position: absolute;
  top: -4px;
  right: 15px;
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: ${props => props.entering ? '#28a745' : props.leaving ? '#dc3545' : '#6c757d'};
`;

const GaugeNumber = styled.div`
  font-size: 16px;
  font-weight: 700;
  color: #212529;
`;

const GaugeRange = styled.div`
  font-size: 12px;
  color: #6c757d;
`;

const CompetitiveGaugeLabel = styled.div`
  font-size: 12px;
  color: #6c757d;
  text-align: center;
`;

// New Pricing & Rebates Section Styles
const PricingRebatesSection = styled.div`
  background: #1a1a1a;
  color: white;
  border-radius: 12px;
  margin-bottom: 32px;
  overflow: hidden;
`;

const PricingRebatesHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 24px;
  background: #1a1a1a;
  border-bottom: 1px solid #333;
`;

const PricingRebatesTitle = styled.h2`
  font-size: 20px;
  font-weight: 600;
  color: white;
  margin: 0;
`;

const PricingRebatesContent = styled.div`
  padding: 24px;
  background: #e9ecef;
  color: #212529;
`;

const PricingRebatesGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
`;

const PricingRebatesCard = styled.div`
  background: white;
  border: 1px solid #e1e5e9;
  border-radius: 8px;
  padding: 20px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
`;

const PricingRebatesCardTitle = styled.h3`
  font-size: 14px;
  font-weight: 500;
  color: #6c757d;
  margin: 0 0 16px 0;
  text-transform: uppercase;
`;

const StatusList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const StatusItem = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 6px 0;
`;

const StatusIcon = styled.div`
  width: 16px;
  height: 16px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 10px;
  color: white;
  flex-shrink: 0;
  background: ${props => props.error ? '#dc3545' : props.success ? '#28a745' : '#6c757d'};
`;

const StatusText = styled.div`
  font-size: 12px;
  color: #212529;
  flex: 1;
`;

const StatusBadge = styled.div`
  font-size: 10px;
  font-weight: 600;
  color: white;
  background: #dc3545;
  padding: 2px 6px;
  border-radius: 10px;
  min-width: 20px;
  text-align: center;
`;

const StatusCount = styled.div`
  font-size: 12px;
  font-weight: 600;
  color: #212529;
  min-width: 30px;
  text-align: right;
`;

const NoRebatesMessage = styled.div`
  font-size: 14px;
  color: #6c757d;
  font-style: italic;
  text-align: center;
  padding: 40px 20px;
`;

// Main Dashboard Content Layout - Welcome stays separate, then flex layout for rest
const DashboardContentLayout = styled.div`
  display: grid;
  grid-template-columns: 1fr 350px;
  gap: 32px;
  align-items: stretch; /* This will make both columns the same height */
  
  @media (max-width: 1200px) {
    grid-template-columns: 1fr 300px;
  }
  
  @media (max-width: 992px) {
    grid-template-columns: 1fr;
  }
`;

const LeftContentSections = styled.div`
  display: flex;
  flex-direction: column;
  gap: 32px;
`;

const RightActivityColumn = styled.div`
  /* Realtime Activity positioned as a normal column */
  height: fit-content;
  min-height: 100%;
  
  @media (max-width: 992px) {
    display: none; /* Hide on smaller screens */
  }
`;

// User welcome section with avatar
const WelcomeSection = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 40px;
  padding: 0;
`;

const UserAvatar = styled.div`
  width: 80px;
  height: 80px;
  border-radius: 50%;
  background: #e9ecef;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  font-weight: 600;
  color: #6c757d;
  flex-shrink: 0;
`;

const WelcomeText = styled.div`
  flex: 1;
`;

const WelcomeName = styled.h1`
  font-size: 28px;
  font-weight: 400;
  color: #212529;
  margin: 0 0 4px 0;
  line-height: 1.2;
`;

const WelcomeSubtext = styled.p`
  font-size: 14px;
  color: #6c757d;
  margin: 0;
  font-weight: 500;
`;

const DealershipName = styled.span`
  color: #6c757d;
`;

const OldDashboardLink = styled.a`
  font-size: 12px;
  color: #007bff;
  text-decoration: none;
  margin-top: 8px;
  display: inline-block;
  
  &:hover {
    text-decoration: underline;
  }
`;

const SectionTitle = styled.h2`
  font-size: 20px;
  font-weight: 600;
  color: #212529;
  margin: 40px 0 24px 0;
  padding: 0;
`;

const MetricsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
  margin-bottom: 40px;
  
  @media (max-width: 1200px) {
    grid-template-columns: repeat(2, 1fr);
  }
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

// Old components removed - replaced with new section-based layout

// Compact view title component
const ViewTitle = styled.h2`
  font-size: 20px;
  font-weight: 600;
  color: #212529;
  margin: 0 0 8px 0;
  padding: 0;
`;

const ViewSubtitle = styled.span`
  font-size: 14px;
  font-weight: 400;
  color: #6c757d;
  margin-left: 8px;
`;

// Compact grid for inside the container
const CompactMetricsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
  margin-top: 20px;
  
  @media (max-width: 1200px) {
    grid-template-columns: repeat(2, 1fr);
  }
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

// Create different dashboard view components
const InventoryPerformanceView = ({ dashboardData }) => (
  <>
    <ViewTitle>Inventory Performance <ViewSubtitle>Last 30 days</ViewSubtitle></ViewTitle>
    <CompactMetricsGrid>
      <DashboardCard
        title="Used Turn"
        value="4.9"
        unit="x"
        trend="up"
        comparison="Avg 6.1"
        details={{
          sold: { label: 'Sold', value: 72, comparison: 57 },
          acquired: { label: 'Acquired', value: 107, comparison: 72 },
          lastMonth: { label: 'Last Month', value: 4.5, comparison: 7.1 }
        }}
      />
      <DashboardCard
        title="Inventory Age"
        value="75"
        unit="d"
        trend="up"
        comparison="NewUsed"
        details={{
          range1: { label: '31-60', value: 51, comparison: 28 },
          range2: { label: '61-90', value: 14, comparison: 16 },
          range3: { label: 'Over 90', value: 78, comparison: 23 }
        }}
      />
      <DashboardCard
        title="Price to Mkt"
        value="100.7"
        unit="%"
        trend="stable"
        comparison="Used"
        details={{
          under95: { label: 'Under 95%', value: 16 },
          range95105: { label: '95-105%', value: 63 },
          over105: { label: 'Over 105%', value: 15 }
        }}
      />
      <DashboardCard
        title="Days To Sale"
        value="83"
        unit="d"
        trend="up"
        comparison="ADS"
        details={{
          days30: { label: '30 Days Ago', value: 47 },
          days60: { label: '60 Days Ago', value: 65 },
          days90: { label: '90 Days Ago', value: 53 }
        }}
      />
    </CompactMetricsGrid>
  </>
);

const InventoryView = () => (
  <>
    <ViewTitle>Inventory</ViewTitle>
    <CompactMetricsGrid style={{ gridTemplateColumns: 'repeat(5, 1fr)' }}>
      <DashboardCard title="New" value="219" />
      <DashboardCard title="Used" value="96" />
      <DashboardCard title="Recon" value="0" />
      <DashboardCard title="Aged (New)" value="55" />
      <DashboardCard title="Aged (Used)" value="23" />
    </CompactMetricsGrid>
  </>
);

const BuyerPerformanceView = () => (
  <>
    <ViewTitle>Buyer Performance <ViewSubtitle>Customer Trade 9/1/2025 - 9/3/2025 Report 🔗</ViewSubtitle></ViewTitle>
    <CompactMetricsGrid style={{ gridTemplateColumns: 'repeat(5, 1fr)' }}>
      <DashboardCard title="Capture" value="—" comparison="42.1% Aug" />
      <DashboardCard title="Appraisals" value="2" comparison="95 Aug" />
      <DashboardCard title="Poached" value="—" comparison="12 Aug" />
      <DashboardCard title="PTM" value="72.6%" comparison="93.1% Aug" />
      <DashboardCard title="CTM" value="51.4%" comparison="78.7% Aug" />
    </CompactMetricsGrid>
  </>
);

const ToDoView = () => (
  <>
    <ViewTitle>To Do</ViewTitle>
    <CompactMetricsGrid style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}>
      <DashboardCard title="Tasks" value="0" />
      <DashboardCard title="Appraisals" value="0" />
      <DashboardCard title="Reminders" value="0" />
      <DashboardCard title="Messages" value="0" />
    </CompactMetricsGrid>
  </>
);

const AppStoreView = () => (
  <>
    <ViewTitle>App Store</ViewTitle>
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '16px', marginTop: '20px' }}>
      <div style={{ background: 'white', border: '1px solid #e1e5e9', borderRadius: '8px', padding: '16px', display: 'flex', gap: '12px' }}>
        <div style={{ width: '40px', height: '40px', background: '#a1e2f4', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
          <span style={{ fontSize: '16px' }}>📋</span>
        </div>
        <div>
          <h3 style={{ fontSize: '14px', fontWeight: 600, margin: '0 0 4px 0' }}>Addendum Stickers</h3>
          <p style={{ fontSize: '12px', color: '#6c757d', margin: 0 }}>Showcase dealer-added features with costs and value.</p>
        </div>
      </div>
      
      <div style={{ background: 'white', border: '1px solid #e1e5e9', borderRadius: '8px', padding: '16px', display: 'flex', gap: '12px' }}>
        <div style={{ width: '40px', height: '40px', background: '#a1e2f4', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
          <span style={{ fontSize: '16px' }}>🚗</span>
        </div>
        <div>
          <h3 style={{ fontSize: '14px', fontWeight: 600, margin: '0 0 4px 0' }}>DriveCentric</h3>
          <p style={{ fontSize: '12px', color: '#6c757d', margin: 0 }}>Push trade opportunities for appraisal.</p>
        </div>
      </div>
    </div>
  </>
);

const DashboardPage = () => {
  const { user } = useAuth();
  const [activeView, setActiveView] = useState('inventory-performance');
  
  const { data: dashboardData, isLoading, error, refetch } = useQuery(
    ['dashboard', user?.id],
    async () => {
      const response = await api.get('/dashboard/overview');
      return response.data;
    },
    {
      refetchInterval: 10000, // Refresh every 10 seconds for faster updates
      staleTime: 0, // Always consider data stale to ensure fresh data
      cacheTime: 0, // Don't cache data
    }
  );

  const { data: dealership } = useQuery(
    'dealership',
    async () => {
      const response = await api.get('/users/dealership');
      return response.data;
    }
  );

  if (isLoading) return <LoadingSpinner />;
  if (error) return <div>Error loading dashboard data</div>;

  const getUserInitials = () => {
    if (!user) return 'U';
    const firstInitial = user.firstName?.charAt(0) || '';
    const lastInitial = user.lastName?.charAt(0) || '';
    return (firstInitial + lastInitial).toUpperCase() || 'U';
  };

  const performanceViewItems = [
    { id: 'inventory-performance', icon: TrendingUp, label: 'Inventory Performance' },
    { id: 'todo', icon: CheckSquare, label: 'To Do' },
    { id: 'inventory', icon: Package, label: 'Inventory' },
    { id: 'buyer-performance', icon: Target, label: 'Buyer Performance' },
    { id: 'app-store', icon: Store, label: 'App Store' },
  ];

  const renderActiveView = () => {
    switch (activeView) {
      case 'inventory-performance':
        return <InventoryPerformanceView dashboardData={dashboardData} />;
      case 'inventory':
        return <InventoryView />;
      case 'buyer-performance':
        return <BuyerPerformanceView />;
      case 'todo':
        return <ToDoView />;
      case 'app-store':
        return <AppStoreView />;
      default:
        return <InventoryPerformanceView dashboardData={dashboardData} />;
    }
  };

  return (
    <DashboardContainer>
      {/* User Welcome Section - Full Width */}
      <WelcomeSection>
        <UserAvatar>
          {getUserInitials()}
        </UserAvatar>
        <WelcomeText>
          <WelcomeName>
            Hi {user?.firstName} {user?.lastName}, here's what's happening
          </WelcomeName>
          <WelcomeSubtext>
            at <DealershipName>{dealership?.name || 'Randy Curnow Buick GMC Kansas City'}</DealershipName>.
          </WelcomeSubtext>
          <WelcomeSubtext>*** Test Account ***</WelcomeSubtext>
          <OldDashboardLink href="#">📄 View the old dashboard</OldDashboardLink>
        </WelcomeText>
      </WelcomeSection>

      {/* Inventory Performance Container - Full Width */}
      <InventoryPerformanceContainer>
            {/* Left Icons Stack */}
            <PerformanceIconSidebar>
              {performanceViewItems.map((item) => {
                const Icon = item.icon;
                return (
                  <PerformanceIcon
                    key={item.id}
                    isActive={activeView === item.id}
                    onClick={() => setActiveView(item.id)}
                    title={item.label}
                  >
                    <Icon />
                  </PerformanceIcon>
                );
              })}
            </PerformanceIconSidebar>

            {/* Dynamic Content Area */}
            <PerformanceContent>
              {renderActiveView()}
            </PerformanceContent>
      </InventoryPerformanceContainer>

      {/* Main Content Layout - Grid with Activity Feed on Right */}
      <DashboardContentLayout>
        <LeftContentSections>
          {/* Acquisitions Section */}
          <AcquisitionsSection>
            {/* Navigation Header */}
            <AcquisitionsHeader>
              <AcquisitionsTitle>Acquisition</AcquisitionsTitle>
              <AcquisitionsNavigation>
                <AcquisitionsNavItem href="/appraisals">
                  Appraisals ↗
                </AcquisitionsNavItem>
                <AcquisitionsNavItem href="/trade-in-leads">
                  Trade-in Leads ↗
                </AcquisitionsNavItem>
                <AcquisitionsNavItem href="/buying-center">
                  Buying Center ↗
                </AcquisitionsNavItem>
                <AcquisitionsNavItem href="/buying-plan">
                  Buying Plan ↗
                </AcquisitionsNavItem>
              </AcquisitionsNavigation>
            </AcquisitionsHeader>

            {/* Acquisitions Content */}
            <AcquisitionsContent>
              <AcquisitionsGrid>
                {/* Street Section */}
                <AcquisitionCard>
                  <AcquisitionCardTitle>Street</AcquisitionCardTitle>
                  <AcquisitionCardValue>2</AcquisitionCardValue>
                  <AcquisitionCardDetails>
                    <AcquisitionDetail>Poached -</AcquisitionDetail>
                    <AcquisitionDetail>Capture - 1</AcquisitionDetail>
                    <AcquisitionDetail>Today - 1</AcquisitionDetail>
                  </AcquisitionCardDetails>
                </AcquisitionCard>

                {/* Trade Section */}
                <AcquisitionCard>
                  <AcquisitionCardTitle>Trade</AcquisitionCardTitle>
                  <AcquisitionCardValue>1</AcquisitionCardValue>
                  <AcquisitionCardDetails>
                    <AcquisitionDetail>Poached -</AcquisitionDetail>
                    <AcquisitionDetail>Capture -</AcquisitionDetail>
                    <AcquisitionDetail>Today -</AcquisitionDetail>
                  </AcquisitionCardDetails>
                </AcquisitionCard>

                {/* Stock Levels Chart */}
                <AcquisitionCard>
                  <AcquisitionCardTitle>Stock Levels</AcquisitionCardTitle>
                  <StockLevelsChart>
                    <div style={{ display: 'flex', gap: '8px', alignItems: 'end', height: '120px', marginTop: '20px' }}>
                      <ChartBar height="20%" color="#ffc107" label="January" />
                      <ChartBar height="25%" color="#ffc107" label="February" />
                      <ChartBar height="30%" color="#28a745" label="March" />
                      <ChartBar height="15%" color="#dc3545" label="April" />
                      <ChartBar height="45%" color="#28a745" label="May" />
                      <ChartBar height="60%" color="#28a745" label="June" />
                      <ChartBar height="80%" color="#28a745" label="July" />
                      <ChartBar height="10%" color="#dc3545" label="August" />
                    </div>
                  </StockLevelsChart>
                </AcquisitionCard>

                {/* This Month Gauge */}
                <AcquisitionCard>
                  <AcquisitionCardTitle>This Month</AcquisitionCardTitle>
                  <GaugeContainer>
                    <GaugeChart>
                      <GaugeValue>0%</GaugeValue>
                    </GaugeChart>
                    <GaugeLabels>
                      <GaugeLabel>Goal</GaugeLabel>
                      <GaugeLabel>Pace</GaugeLabel>
                      <GaugeGoal>20</GaugeGoal>
                    </GaugeLabels>
                  </GaugeContainer>
                </AcquisitionCard>
              </AcquisitionsGrid>

              {/* Network and Service Cards */}
              <AcquisitionsBottomGrid>
                <AcquisitionCard>
                  <AcquisitionCardTitle>Network</AcquisitionCardTitle>
                  <AcquisitionCardValue>0</AcquisitionCardValue>
                  <AcquisitionCardDetails>
                    <AcquisitionDetail>Seller Deals -</AcquisitionDetail>
                    <AcquisitionDetail>Buyer Deals -</AcquisitionDetail>
                  </AcquisitionCardDetails>
                </AcquisitionCard>

                <AcquisitionCard>
                  <AcquisitionCardTitle>Service</AcquisitionCardTitle>
                  <AcquisitionCardValue>0</AcquisitionCardValue>
                </AcquisitionCard>
              </AcquisitionsBottomGrid>

              {/* Recent Vehicles */}
              <RecentSection>
                <RecentTitle>Recent</RecentTitle>
                <RecentVehicles>
                  <VehicleItem>
                    <VehicleIcon style={{ background: '#28a745' }}>🚗</VehicleIcon>
                    <VehicleInfo>
                      <VehicleName>15 Terrain</VehicleName>
                      <VehicleDate>9/3</VehicleDate>
                    </VehicleInfo>
                  </VehicleItem>
                  <VehicleItem>
                    <VehicleIcon style={{ background: '#dc3545', color: 'white' }}>⭕</VehicleIcon>
                    <VehicleInfo>
                      <VehicleName>26 Sierra 1500</VehicleName>
                      <VehicleDate>9/2</VehicleDate>
                    </VehicleInfo>
                  </VehicleItem>
                  <VehicleItem>
                    <VehicleIcon style={{ background: '#dc3545', color: 'white' }}>⭕</VehicleIcon>
                    <VehicleInfo>
                      <VehicleName>26 Sierra 1500</VehicleName>
                      <VehicleDate>9/2</VehicleDate>
                    </VehicleInfo>
                  </VehicleItem>
                  <VehicleItem>
                    <VehicleIcon style={{ background: '#dc3545', color: 'white' }}>⭕</VehicleIcon>
                    <VehicleInfo>
                      <VehicleName>26 Encore GX</VehicleName>
                      <VehicleDate>9/2</VehicleDate>
                    </VehicleInfo>
                  </VehicleItem>
                  <VehicleItem>
                    <VehicleIcon style={{ background: '#007bff', color: 'white' }}>🚗</VehicleIcon>
                    <VehicleInfo>
                      <VehicleName>20 M8</VehicleName>
                      <VehicleDate>9/2</VehicleDate>
                    </VehicleInfo>
                  </VehicleItem>
                  <VehicleItem>
                    <VehicleIcon style={{ background: '#6c757d', color: 'white' }}>🚗</VehicleIcon>
                    <VehicleInfo>
                      <VehicleName>15 911</VehicleName>
                      <VehicleDate>9/2</VehicleDate>
                    </VehicleInfo>
                  </VehicleItem>
                  <VehicleItem>
                    <VehicleIcon style={{ background: '#dc3545', color: 'white' }}>⭕</VehicleIcon>
                    <VehicleInfo>
                      <VehicleName>25 Enclave</VehicleName>
                      <VehicleDate>9/2</VehicleDate>
                    </VehicleInfo>
                  </VehicleItem>
                </RecentVehicles>
              </RecentSection>
            </AcquisitionsContent>
          </AcquisitionsSection>

          {/* Sales Section - Similar to Acquisitions */}
          <SalesSection>
            {/* Navigation Header */}
            <SalesHeader>
              <SalesTitle>Sales</SalesTitle>
              <SalesNavigation>
                <SalesNavItem href="/sales-log">
                  Sales Log ↗
                </SalesNavItem>
                <SalesNavItem href="/used-vehicles">
                  Used Vehicles ↗
                </SalesNavItem>
                <SalesNavItem href="/score-board">
                  Score Board ↗
                </SalesNavItem>
              </SalesNavigation>
            </SalesHeader>

            {/* Sales Content */}
            <SalesContent>
              <SalesGrid>
                {/* Total Closed */}
                <SalesCard>
                  <SalesCardTitle>Total Closed</SalesCardTitle>
                  <SalesCardValue>0</SalesCardValue>
                  <SalesCardSubtitle>Deals Today</SalesCardSubtitle>
                  <SalesCardSubValue>3</SalesCardSubValue>
                </SalesCard>

                {/* Deals Pending */}
                <SalesCard>
                  <SalesCardTitle>Deals Pending</SalesCardTitle>
                  <SalesCardValue style={{ color: '#ff6b6b' }}>0</SalesCardValue>
                  <SalesCardSubtitle>August</SalesCardSubtitle>
                  <SalesCardSubValue>132</SalesCardSubValue>
                </SalesCard>

                {/* Top Performers */}
                <SalesCard>
                  <SalesCardTitle>Top Performers</SalesCardTitle>
                  <SalesNoData>- no sales -</SalesNoData>
                </SalesCard>

                {/* This Month Gauge */}
                <SalesCard>
                  <SalesCardTitle>This Month</SalesCardTitle>
                  <SalesGaugeContainer>
                    <SalesGaugeChart>
                      <SalesGaugeValue>0%</SalesGaugeValue>
                    </SalesGaugeChart>
                    <SalesGaugeLabels>
                      <SalesGaugeInfo>
                        <SalesGaugeLabel>Quota</SalesGaugeLabel>
                        <SalesGaugeNumber style={{ color: '#4da6ff' }}>100</SalesGaugeNumber>
                      </SalesGaugeInfo>
                      <SalesGaugeInfo>
                        <SalesGaugeLabel>Pace</SalesGaugeLabel>
                        <SalesGaugeNumber>—</SalesGaugeNumber>
                      </SalesGaugeInfo>
                    </SalesGaugeLabels>
                  </SalesGaugeContainer>
                </SalesCard>
              </SalesGrid>

              {/* Recent Vehicles */}
              <SalesRecentSection>
                <SalesRecentTitle>Recent</SalesRecentTitle>
                <SalesRecentVehicles>
                  <SalesVehicleItem>
                    <SalesVehicleIcon>👤</SalesVehicleIcon>
                    <SalesVehicleInfo>
                      <SalesVehicleName>16 Escalade</SalesVehicleName>
                      <SalesVehicleDate>9/3</SalesVehicleDate>
                    </SalesVehicleInfo>
                  </SalesVehicleItem>
                  <SalesVehicleItem>
                    <SalesVehicleIcon>👤</SalesVehicleIcon>
                    <SalesVehicleInfo>
                      <SalesVehicleName>25 Yukon</SalesVehicleName>
                      <SalesVehicleDate>9/3</SalesVehicleDate>
                    </SalesVehicleInfo>
                  </SalesVehicleItem>
                  <SalesVehicleItem>
                    <SalesVehicleIcon>👤</SalesVehicleIcon>
                    <SalesVehicleInfo>
                      <SalesVehicleName>26 Enclave</SalesVehicleName>
                      <SalesVehicleDate>9/3</SalesVehicleDate>
                    </SalesVehicleInfo>
                  </SalesVehicleItem>
                  <SalesVehicleItem>
                    <SalesVehicleIcon>👤</SalesVehicleIcon>
                    <SalesVehicleInfo>
                      <SalesVehicleName>26 Encore GX</SalesVehicleName>
                      <SalesVehicleDate>9/3</SalesVehicleDate>
                    </SalesVehicleInfo>
                  </SalesVehicleItem>
                  <SalesVehicleItem>
                    <SalesVehicleIcon>👤</SalesVehicleIcon>
                    <SalesVehicleInfo>
                      <SalesVehicleName>26 Envista</SalesVehicleName>
                      <SalesVehicleDate>9/2</SalesVehicleDate>
                    </SalesVehicleInfo>
                  </SalesVehicleItem>
                  <SalesVehicleItem>
                    <SalesVehicleIcon>👤</SalesVehicleIcon>
                    <SalesVehicleInfo>
                      <SalesVehicleName>08 911</SalesVehicleName>
                      <SalesVehicleDate>9/2</SalesVehicleDate>
                    </SalesVehicleInfo>
                  </SalesVehicleItem>
                  <SalesVehicleItem>
                    <SalesVehicleIcon>👤</SalesVehicleIcon>
                    <SalesVehicleInfo>
                      <SalesVehicleName>19 Challenger</SalesVehicleName>
                      <SalesVehicleDate>9/2</SalesVehicleDate>
                    </SalesVehicleInfo>
                  </SalesVehicleItem>
                </SalesRecentVehicles>
              </SalesRecentSection>
            </SalesContent>
          </SalesSection>

          {/* Operations & Merchandising Section */}
          <OperationsSection>
            {/* Navigation Header */}
            <OperationsHeader>
              <OperationsTitle>Operations & Merchandising</OperationsTitle>
              <OperationsNavigation>
                <OperationsNavItem href="/task-management">
                  Task Management ↗
                </OperationsNavItem>
              </OperationsNavigation>
            </OperationsHeader>

            {/* Operations Content */}
            <OperationsContent>
              <OperationsGrid>
                {/* Frontline Days */}
                <OperationsCard>
                  <OperationsCardTitle>Frontline Days</OperationsCardTitle>
                  <OperationsCardValue>58.0</OperationsCardValue>
                  <OperationsCardDetails>
                    <OperationsDetail>20 Days - 4</OperationsDetail>
                    <OperationsDetail>10 Days - 2</OperationsDetail>
                    <OperationsDetail>Total NFR - 20</OperationsDetail>
                  </OperationsCardDetails>
                </OperationsCard>

                {/* Avg Investment */}
                <OperationsCard>
                  <OperationsCardTitle>Avg Investment</OperationsCardTitle>
                  <OperationsCardValue>52,051</OperationsCardValue>
                  <OperationsCardDetails>
                    <OperationsDetail>Average - $52,051</OperationsDetail>
                    <OperationsDetail>Median - $40,800</OperationsDetail>
                    <OperationsDetail>Total - $5.0M</OperationsDetail>
                  </OperationsCardDetails>
                </OperationsCard>

                {/* Merchandising Checklist */}
                <OperationsCard>
                  <OperationsCardTitle>Merchandising Checklist</OperationsCardTitle>
                  <MerchandisingList>
                    <MerchandisingItem>
                      <MerchandisingIcon error>⚠</MerchandisingIcon>
                      <MerchandisingText>Not Frontline Ready</MerchandisingText>
                      <MerchandisingCount>20</MerchandisingCount>
                    </MerchandisingItem>
                    <MerchandisingItem>
                      <MerchandisingIcon success>✓</MerchandisingIcon>
                      <MerchandisingText>No Description</MerchandisingText>
                      <MerchandisingCount>OK</MerchandisingCount>
                    </MerchandisingItem>
                    <MerchandisingItem>
                      <MerchandisingIcon error>⚠</MerchandisingIcon>
                      <MerchandisingText>Photos</MerchandisingText>
                      <MerchandisingCount error>10</MerchandisingCount>
                    </MerchandisingItem>
                    <MerchandisingItem>
                      <MerchandisingIcon error>⚠</MerchandisingIcon>
                      <MerchandisingText>No Price</MerchandisingText>
                      <MerchandisingCount>3</MerchandisingCount>
                    </MerchandisingItem>
                    <MerchandisingItem>
                      <MerchandisingIcon success>✓</MerchandisingIcon>
                      <MerchandisingText>No Trim</MerchandisingText>
                      <MerchandisingCount>OK</MerchandisingCount>
                    </MerchandisingItem>
                    <MerchandisingItem>
                      <MerchandisingIcon error>⚠</MerchandisingIcon>
                      <MerchandisingText>Stale Price</MerchandisingText>
                      <MerchandisingCount>76</MerchandisingCount>
                    </MerchandisingItem>
                    <MerchandisingItem>
                      <MerchandisingIcon error>⚠</MerchandisingIcon>
                      <MerchandisingText>Need Appraisal</MerchandisingText>
                      <MerchandisingCount>1</MerchandisingCount>
                    </MerchandisingItem>
                    <MerchandisingItem>
                      <MerchandisingIcon error>⚠</MerchandisingIcon>
                      <MerchandisingText>Desc. Needs Review</MerchandisingText>
                      <MerchandisingCount>5</MerchandisingCount>
                    </MerchandisingItem>
                    <MerchandisingItem>
                      <MerchandisingIcon error>⚠</MerchandisingIcon>
                      <MerchandisingText>Safety Recalls</MerchandisingText>
                      <MerchandisingCount>4</MerchandisingCount>
                    </MerchandisingItem>
                  </MerchandisingList>
                </OperationsCard>

                {/* Pricing & Online Status */}
                <OperationsCard>
                  <PricingSection>
                    <PricingIcon>$</PricingIcon>
                    <PricingLabel>Pricing</PricingLabel>
                  </PricingSection>
                  <OnlineSection>
                    <OnlineIcons>
                      <OnlineIcon success>💰</OnlineIcon>
                      <OnlineIcon error>📷</OnlineIcon>
                    </OnlineIcons>
                    <OnlineLabel>Online</OnlineLabel>
                  </OnlineSection>
                  <TasksSection>
                    <TasksIcon>✓</TasksIcon>
                    <TasksLabel>Tasks</TasksLabel>
                  </TasksSection>
                </OperationsCard>
              </OperationsGrid>

              {/* Price to Market Chart */}
              <OperationsBottomGrid>
                <OperationsChartCard>
                  <OperationsChartTabs>
                    <OperationsTab active>PTM+</OperationsTab>
                    <OperationsTab>Investment</OperationsTab>
                    <OperationsTab>Price Age</OperationsTab>
                    <OperationsTab>Inventory Age</OperationsTab>
                  </OperationsChartTabs>
                  <OperationsChartTitle>Price to Market +</OperationsChartTitle>
                  <PriceToMarketChart>
                    <ChartBars>
                      <PriceBar height="60%" color="#28a745" label="0-20" />
                      <PriceBar height="55%" color="#28a745" label="21-40" />
                      <PriceBar height="45%" color="#ffc107" label="41-60" />
                      <PriceBar height="50%" color="#ffc107" label="61-80" />
                      <PriceBar height="40%" color="#fd7e14" label="81-100" />
                      <PriceBar height="35%" color="#dc3545" label="101-120" />
                      <PriceBar height="30%" color="#dc3545" label="121" />
                    </ChartBars>
                    <ChartLabels>
                      <ChartLabel>0-20</ChartLabel>
                      <ChartLabel>21-40</ChartLabel>
                      <ChartLabel>41-60</ChartLabel>
                      <ChartLabel>61-80</ChartLabel>
                      <ChartLabel>81-100</ChartLabel>
                      <ChartLabel>101-120</ChartLabel>
                      <ChartLabel>121</ChartLabel>
                    </ChartLabels>
                  </PriceToMarketChart>
                </OperationsChartCard>
              </OperationsBottomGrid>
            </OperationsContent>
          </OperationsSection>

          {/* Competitive Strategy Section */}
          <CompetitiveSection>
            {/* Header without navigation */}
            <CompetitiveHeader>
              <CompetitiveTitle>Competitive Strategy</CompetitiveTitle>
            </CompetitiveHeader>

            {/* Competitive Content */}
            <CompetitiveContent>
              <CompetitiveGrid>
                {/* Price to Market Cards */}
                <CompetitiveCard>
                  <CompetitiveCardTitle>Price to Market</CompetitiveCardTitle>
                  <CompetitiveCardValue>100.7%</CompetitiveCardValue>
                  <CompetitiveDetails>
                    <CompetitiveDetail>Under 95% - 16</CompetitiveDetail>
                    <CompetitiveDetail>95-105% - 63</CompetitiveDetail>
                    <CompetitiveDetail>Over 105% - 15</CompetitiveDetail>
                  </CompetitiveDetails>
                </CompetitiveCard>

                <CompetitiveCard>
                  <CompetitiveCardTitle>Price to Market +</CompetitiveCardTitle>
                  <CompetitiveCardValue>100.9%</CompetitiveCardValue>
                  <CompetitiveDetails>
                    <CompetitiveDetail>Under 95% - 20</CompetitiveDetail>
                    <CompetitiveDetail>95-105% - 60</CompetitiveDetail>
                    <CompetitiveDetail>Over 105% - 14</CompetitiveDetail>
                  </CompetitiveDetails>
                </CompetitiveCard>

                <CompetitiveCard>
                  <CompetitiveCardTitle>Cost to Market</CompetitiveCardTitle>
                  <CompetitiveCardValue>94.5%</CompetitiveCardValue>
                  <CompetitiveDetails>
                    <CompetitiveDetail>Under 95% - 16</CompetitiveDetail>
                    <CompetitiveDetail>95-105% - 63</CompetitiveDetail>
                    <CompetitiveDetail>Over 105% - 15</CompetitiveDetail>
                  </CompetitiveDetails>
                </CompetitiveCard>

                <CompetitiveCard>
                  <CompetitiveCardTitle>Cost To Market +</CompetitiveCardTitle>
                  <CompetitiveCardValue>96.3%</CompetitiveCardValue>
                  <CompetitiveDetails>
                    <CompetitiveDetail>Under 95% - 20</CompetitiveDetail>
                    <CompetitiveDetail>95-105% - 60</CompetitiveDetail>
                    <CompetitiveDetail>Over 105% - 14</CompetitiveDetail>
                  </CompetitiveDetails>
                </CompetitiveCard>

                {/* Direct Competitors */}
                <CompetitiveCard style={{ gridColumn: 'span 2' }}>
                  <CompetitiveCardTitle>Direct Competitors</CompetitiveCardTitle>
                  <CompetitorsList>
                    <CompetitorItem>
                      <CompetitorIcon up>↑</CompetitorIcon>
                      <CompetitorName>Cardinal Buick GMC Inc.</CompetitorName>
                      <CompetitorCounts>
                        <CompetitorCount>11</CompetitorCount>
                        <CompetitorCount success>0</CompetitorCount>
                      </CompetitorCounts>
                    </CompetitorItem>
                    <CompetitorItem>
                      <CompetitorIcon down>↓</CompetitorIcon>
                      <CompetitorName>Woodhouse Ford South of Plattsmouth</CompetitorName>
                      <CompetitorCounts>
                        <CompetitorCount>0</CompetitorCount>
                        <CompetitorCount>10</CompetitorCount>
                      </CompetitorCounts>
                    </CompetitorItem>
                    <CompetitorItem>
                      <CompetitorIcon up>↑</CompetitorIcon>
                      <CompetitorName>HBI Auto</CompetitorName>
                      <CompetitorCounts>
                        <CompetitorCount>5</CompetitorCount>
                        <CompetitorCount>4</CompetitorCount>
                      </CompetitorCounts>
                    </CompetitorItem>
                    <CompetitorItem>
                      <CompetitorIcon up>↑</CompetitorIcon>
                      <CompetitorName>Laura Buick GMC</CompetitorName>
                      <CompetitorCounts>
                        <CompetitorCount>5</CompetitorCount>
                        <CompetitorCount>2</CompetitorCount>
                      </CompetitorCounts>
                    </CompetitorItem>
                    <CompetitorItem>
                      <CompetitorIcon down>↓</CompetitorIcon>
                      <CompetitorName>Billion Chevrolet Buick GMC of Iowa City</CompetitorName>
                      <CompetitorCounts>
                        <CompetitorCount>1</CompetitorCount>
                        <CompetitorCount>6</CompetitorCount>
                      </CompetitorCounts>
                    </CompetitorItem>
                    <CompetitorItem>
                      <CompetitorIcon down>↓</CompetitorIcon>
                      <CompetitorName>Sapaugh Chevrolet Buick GMC</CompetitorName>
                      <CompetitorCounts>
                        <CompetitorCount>1</CompetitorCount>
                        <CompetitorCount>6</CompetitorCount>
                      </CompetitorCounts>
                    </CompetitorItem>
                    <CompetitorItem>
                      <CompetitorIcon up>↑</CompetitorIcon>
                      <CompetitorName>AutoCenters Herculaneum</CompetitorName>
                      <CompetitorCounts>
                        <CompetitorCount>5</CompetitorCount>
                        <CompetitorCount>2</CompetitorCount>
                      </CompetitorCounts>
                    </CompetitorItem>
                    <CompetitorItem>
                      <CompetitorIcon down>↓</CompetitorIcon>
                      <CompetitorName>Edwards Mitsubishi of Council Bluffs</CompetitorName>
                      <CompetitorCounts>
                        <CompetitorCount>3</CompetitorCount>
                        <CompetitorCount>5</CompetitorCount>
                      </CompetitorCounts>
                    </CompetitorItem>
                    <CompetitorItem>
                      <CompetitorIcon up>↑</CompetitorIcon>
                      <CompetitorName>AutoCenters Nissan</CompetitorName>
                      <CompetitorCounts>
                        <CompetitorCount>4</CompetitorCount>
                        <CompetitorCount>1</CompetitorCount>
                      </CompetitorCounts>
                    </CompetitorItem>
                    <CompetitorItem>
                      <CompetitorIcon down>↓</CompetitorIcon>
                      <CompetitorName>Pinegar Chevrolet Buick GMC of Branson</CompetitorName>
                      <CompetitorCounts>
                        <CompetitorCount>0</CompetitorCount>
                        <CompetitorCount>3</CompetitorCount>
                      </CompetitorCounts>
                    </CompetitorItem>
                  </CompetitorsList>
                </CompetitiveCard>

                {/* Vehicles Entering/Leaving Gauges */}
                <CompetitiveCard>
                  <CompetitiveCardTitle>Vehicles Entering</CompetitiveCardTitle>
                  <VehicleGaugeContainer>
                    <VehicleGauge>
                      <GaugeIndicator entering />
                      <GaugeNumber>8</GaugeNumber>
                      <GaugeRange>18</GaugeRange>
                    </VehicleGauge>
                    <CompetitiveGaugeLabel>Priced Like Mine</CompetitiveGaugeLabel>
                  </VehicleGaugeContainer>
                </CompetitiveCard>

                <CompetitiveCard>
                  <CompetitiveCardTitle>Vehicles Leaving</CompetitiveCardTitle>
                  <VehicleGaugeContainer>
                    <VehicleGauge>
                      <GaugeIndicator leaving />
                      <GaugeNumber>18</GaugeNumber>
                      <GaugeRange>19</GaugeRange>
                    </VehicleGauge>
                    <CompetitiveGaugeLabel>Priced Below Mine</CompetitiveGaugeLabel>
                  </VehicleGaugeContainer>
                </CompetitiveCard>
              </CompetitiveGrid>
            </CompetitiveContent>
          </CompetitiveSection>

          {/* New Pricing & Rebates Section */}
          <PricingRebatesSection>
            {/* Header without navigation */}
            <PricingRebatesHeader>
              <PricingRebatesTitle>New Pricing & Rebates</PricingRebatesTitle>
            </PricingRebatesHeader>

            {/* Pricing & Rebates Content */}
            <PricingRebatesContent>
              <PricingRebatesGrid>
                {/* Status Column */}
                <PricingRebatesCard>
                  <PricingRebatesCardTitle>Status</PricingRebatesCardTitle>
                  <StatusList>
                    <StatusItem>
                      <StatusIcon error>⚠</StatusIcon>
                      <StatusText>Not Frontline Ready</StatusText>
                      <StatusCount>53</StatusCount>
                    </StatusItem>
                    <StatusItem>
                      <StatusIcon success>✓</StatusIcon>
                      <StatusText>No Description</StatusText>
                      <StatusCount>OK</StatusCount>
                    </StatusItem>
                    <StatusItem>
                      <StatusIcon error>⚠</StatusIcon>
                      <StatusText>Photos</StatusText>
                      <StatusBadge>23</StatusBadge>
                      <StatusCount>30</StatusCount>
                    </StatusItem>
                    <StatusItem>
                      <StatusIcon success>✓</StatusIcon>
                      <StatusText>No Price</StatusText>
                      <StatusCount>OK</StatusCount>
                    </StatusItem>
                    <StatusItem>
                      <StatusIcon success>✓</StatusIcon>
                      <StatusText>No Trim</StatusText>
                      <StatusCount>OK</StatusCount>
                    </StatusItem>
                    <StatusItem>
                      <StatusIcon error>⚠</StatusIcon>
                      <StatusText>Desc. Builder</StatusText>
                      <StatusCount>45</StatusCount>
                    </StatusItem>
                    <StatusItem>
                      <StatusIcon success>✓</StatusIcon>
                      <StatusText>Safety Recalls</StatusText>
                      <StatusCount>OK</StatusCount>
                    </StatusItem>
                  </StatusList>
                </PricingRebatesCard>

                {/* Newest Rebates Column */}
                <PricingRebatesCard>
                  <PricingRebatesCardTitle>Newest Rebates</PricingRebatesCardTitle>
                  <NoRebatesMessage>No rebate information to display</NoRebatesMessage>
                </PricingRebatesCard>
              </PricingRebatesGrid>
            </PricingRebatesContent>
          </PricingRebatesSection>
        </LeftContentSections>
        
        <RightActivityColumn>
          <ActivityFeed activities={dashboardData?.realtimeActivity || []} />
        </RightActivityColumn>
      </DashboardContentLayout>
    </DashboardContainer>
  );
};

export default DashboardPage;