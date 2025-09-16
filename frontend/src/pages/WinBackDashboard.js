import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { useQuery } from 'react-query';
import { 
  TrendingUp, 
  Users, 
  DollarSign, 
  Target,
  Mail,
  Phone,
  Calendar,
  Eye,
  CheckSquare,
  AlertCircle,
  ArrowUpRight,
  Filter,
  Zap
} from 'lucide-react';
import api from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';
import CampaignSender from '../components/CampaignSender';

const DashboardContainer = styled.div`
  padding: 24px;
  background: #f8f9fa;
  min-height: calc(100vh - 94px);
`;

const DashboardHeader = styled.div`
  background: #1a1a1a;
  color: white;
  padding: 32px;
  border-radius: 12px;
  margin-bottom: 32px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.2);
  position: relative;
  overflow: hidden;
  border: 1px solid #333;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: linear-gradient(45deg, transparent 0%, rgba(255,255,255,0.05) 50%, transparent 100%);
    animation: shimmer 4s ease-in-out infinite;
  }
  
  @keyframes shimmer {
    0% { transform: translateX(-100%); }
    100% { transform: translateX(100%); }
  }
`;

const HeaderContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
`;

const HeaderTitle = styled.h1`
  font-size: 32px;
  font-weight: 700;
  margin: 0 0 8px 0;
  display: flex;
  align-items: center;
  gap: 12px;
  color: white;
  position: relative;
  z-index: 1;
  animation: fadeInDown 1s ease-out;
  
  svg {
    color: #ffd700;
    animation: gentlePulse 3s ease-in-out infinite;
    filter: drop-shadow(0 0 8px rgba(255, 215, 0, 0.3));
  }
  
  @keyframes gentlePulse {
    0%, 100% { transform: scale(1); opacity: 1; }
    50% { transform: scale(1.05); opacity: 0.9; }
  }
  
  @keyframes fadeInDown {
    0% {
      opacity: 0;
      transform: translateY(-20px);
    }
    100% {
      opacity: 1;
      transform: translateY(0);
    }
  }
`;

const HeaderSubtitle = styled.p`
  font-size: 18px;
  margin: 0;
  color: #e0e0e0;
  position: relative;
  z-index: 1;
  animation: fadeInUp 1s ease-out 0.3s both;
  
  @keyframes fadeInUp {
    0% {
      opacity: 0;
      transform: translateY(20px);
    }
    100% {
      opacity: 1;
      transform: translateY(0);
    }
  }
`;

// Hero Section Styles
const HeroSection = styled.div`
  background: linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%);
  border-radius: 16px;
  padding: 40px;
  margin-bottom: 32px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.08);
  border: 1px solid #e9ecef;
  position: relative;
  overflow: hidden;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: linear-gradient(45deg, transparent 0%, rgba(196,30,58,0.03) 50%, transparent 100%);
    animation: heroShimmer 4s ease-in-out infinite;
  }
  
  @keyframes heroShimmer {
    0%, 100% { transform: translateX(-100%); }
    50% { transform: translateX(100%); }
  }
`;

const HeroContent = styled.div`
  position: relative;
  z-index: 1;
`;

const HeroTitle = styled.h2`
  font-size: 28px;
  font-weight: 700;
  color: #1a1a1a;
  margin: 0 0 8px 0;
  display: flex;
  align-items: center;
  gap: 12px;
  
  .hero-icon {
    color: #c41e3a;
    animation: heroIconFloat 3s ease-in-out infinite;
  }
  
  @keyframes heroIconFloat {
    0%, 100% { transform: translateY(0px); }
    50% { transform: translateY(-5px); }
  }
`;

const HeroSubtitle = styled.p`
  font-size: 16px;
  color: #6c757d;
  margin: 0 0 32px 0;
`;

const HeroMetrics = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 24px;
  margin-bottom: 32px;
`;

const HeroMetricCard = styled.div`
  background: white;
  border-radius: 12px;
  padding: 24px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.06);
  border: 1px solid #e9ecef;
  display: flex;
  align-items: center;
  gap: 20px;
  transition: all 0.3s ease;
  animation: fadeInUp 0.8s ease-out;
  
  &.primary {
    background: linear-gradient(135deg, #c41e3a 0%, #1a1a1a 100%);
    color: white;
    border: none;
    transform: scale(1.02);
    
    .hero-metric-icon {
      background: rgba(255, 255, 255, 0.2);
      color: white;
    }
  }
  
  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 12px 32px rgba(0, 0, 0, 0.12);
  }
  
  @keyframes fadeInUp {
    from {
      opacity: 0;
      transform: translateY(30px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
`;

const HeroMetricIcon = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 64px;
  height: 64px;
  border-radius: 12px;
  background: #f8f9fa;
  color: #c41e3a;
  flex-shrink: 0;
`;

const HeroMetricContent = styled.div`
  flex: 1;
`;

const HeroMetricValue = styled.div`
  font-size: 32px;
  font-weight: 700;
  color: inherit;
  margin-bottom: 4px;
  animation: countUp 2s ease-out;
  
  &.revenue {
    background: linear-gradient(135deg, #27ae60, #2ecc71);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    font-size: 36px;
  }
  
  @keyframes countUp {
    from { opacity: 0; transform: scale(0.5); }
    to { opacity: 1; transform: scale(1); }
  }
`;

const HeroMetricLabel = styled.div`
  font-size: 14px;
  font-weight: 500;
  color: inherit;
  opacity: 0.8;
  margin-bottom: 4px;
`;

const HeroMetricTrend = styled.div`
  font-size: 13px;
  font-weight: 500;
  color: ${props => props.positive ? '#27ae60' : '#e74c3c'};
  display: flex;
  align-items: center;
  gap: 4px;
`;

const HeroStats = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
  gap: 24px;
  padding: 20px;
  background: rgba(196, 30, 58, 0.05);
  border-radius: 12px;
  border: 1px solid rgba(196, 30, 58, 0.1);
`;

const HeroStat = styled.div`
  text-align: center;
  animation: fadeIn 1s ease-out;
  
  @keyframes fadeIn {
    from { opacity: 0; }
    to { opacity: 1; }
  }
`;

const HeroStatValue = styled.div`
  font-size: 24px;
  font-weight: 700;
  color: #c41e3a;
  margin-bottom: 4px;
`;

const HeroStatLabel = styled.div`
  font-size: 12px;
  font-weight: 500;
  color: #6c757d;
  text-transform: uppercase;
`;

const MetricsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 24px;
  margin-bottom: 32px;
`;

const MetricCard = styled.div`
  background: white;
  border-radius: 12px;
  padding: 24px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
  border: 1px solid #e1e5e9;
  transition: all 0.2s ease;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.1);
  }
`;

const MetricHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 16px;
`;

const MetricIcon = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  border-radius: 12px;
  background: ${props => props.color || '#2c3e50'};
  color: white;
`;

const MetricTitle = styled.h3`
  font-size: 16px;
  font-weight: 600;
  color: #2c3e50;
  margin: 0;
`;

const MetricValue = styled.div`
  font-size: 32px;
  font-weight: 700;
  color: #2c3e50;
  margin-bottom: 8px;
`;

const MetricChange = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 14px;
  color: ${props => props.positive ? '#28a745' : props.negative ? '#dc3545' : '#6c757d'};
  font-weight: 500;
`;

const ContentGrid = styled.div`
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 32px;
`;

const MainContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
`;

const Sidebar = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
`;

const Card = styled.div`
  background: white;
  border-radius: 12px;
  padding: 24px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
  border: 1px solid #e1e5e9;
`;

const CardHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: between;
  margin-bottom: 20px;
`;

const CardTitle = styled.h2`
  font-size: 20px;
  font-weight: 600;
  color: #2c3e50;
  margin: 0;
  flex: 1;
`;

const ActionButton = styled.button`
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 8px 16px;
  background: #007bff;
  color: white;
  border: none;
  border-radius: 6px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
  
  &:hover {
    background: #0056b3;
    transform: translateY(-1px);
  }
`;

const OpportunityList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const OpportunityItem = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 16px;
  background: #f8f9fa;
  border-radius: 8px;
  border: 1px solid #e9ecef;
  transition: all 0.2s ease;
  cursor: pointer;
  
  &:hover {
    background: #e9ecef;
    transform: translateX(4px);
  }
`;

const OpportunityAvatar = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: linear-gradient(135deg, #34495e 0%, #2c3e50 100%);
  color: white;
  font-weight: 600;
  font-size: 18px;
`;

const OpportunityDetails = styled.div`
  flex: 1;
`;

const OpportunityName = styled.div`
  font-weight: 600;
  color: #2c3e50;
  margin-bottom: 4px;
`;

const OpportunityMeta = styled.div`
  font-size: 13px;
  color: #6c757d;
`;

const OpportunityValue = styled.div`
  text-align: right;
`;

const OpportunityAmount = styled.div`
  font-weight: 600;
  color: #28a745;
  font-size: 16px;
`;

const OpportunityScore = styled.div`
  font-size: 12px;
  color: #6c757d;
  margin-top: 2px;
`;

const StatusBadge = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 4px 8px;
  background: ${props => {
    switch (props.status) {
      case 'identified': return '#fff3cd';
      case 'contacted': return '#d1ecf1';
      case 'engaged': return '#d4edda';
      case 'converted': return '#d4edda';
      default: return '#f8f9fa';
    }
  }};
  color: ${props => {
    switch (props.status) {
      case 'identified': return '#856404';
      case 'contacted': return '#0c5460';
      case 'engaged': return '#155724';
      case 'converted': return '#155724';
      default: return '#6c757d';
    }
  }};
  border-radius: 12px;
  font-size: 12px;
  font-weight: 500;
`;

const PriorityIndicator = styled.div`
  width: 4px;
  height: 100%;
  background: ${props => {
    switch (props.priority) {
      case 'urgent': return '#dc3545';
      case 'high': return '#fd7e14';
      case 'medium': return '#ffc107';
      default: return '#28a745';
    }
  }};
  border-radius: 2px;
`;

const WinBackDashboard = () => {
  const [selectedPeriod, setSelectedPeriod] = useState('month');
  const [opportunityFilter, setOpportunityFilter] = useState('all');
  const [showCampaignSender, setShowCampaignSender] = useState(false);

  // Fetch analytics data
  const { data: analyticsData, isLoading: analyticsLoading } = useQuery(
    ['winback-analytics', selectedPeriod],
    async () => {
      const response = await api.get(`/winback/analytics/dashboard?period=${selectedPeriod}`);
      return response.data;
    },
    {
      refetchInterval: 30000,
      staleTime: 10000,
    }
  );

  // Fetch opportunities
  const { data: opportunitiesData, isLoading: opportunitiesLoading } = useQuery(
    ['winback-opportunities', opportunityFilter],
    async () => {
      const params = opportunityFilter !== 'all' ? `?status=${opportunityFilter}` : '';
      const response = await api.get(`/winback/opportunities${params}`);
      return response.data;
    },
    {
      refetchInterval: 60000,
      staleTime: 30000,
    }
  );

  if (analyticsLoading) {
    return <LoadingSpinner text="Loading Win-Back Dashboard..." />;
  }

  const analytics = analyticsData?.data || {};
  const opportunities = opportunitiesData?.data || [];

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount || 0);
  };

  const formatPercentage = (value) => {
    return `${(value || 0).toFixed(1)}%`;
  };

  const getCustomerInitials = (name) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  };

  return (
    <DashboardContainer>
      <DashboardHeader>
        <HeaderContent>
          <HeaderTitle>
            <Zap size={36} />
            Customer Win-Back Engine
          </HeaderTitle>
          <HeaderSubtitle>
            Revolutionary customer retention system generating recurring revenue through intelligent win-back campaigns
          </HeaderSubtitle>
        </HeaderContent>
      </DashboardHeader>

      {/* Hero Section - This Month Summary */}
      <HeroSection>
        <HeroContent>
          <HeroTitle>
            <TrendingUp className="hero-icon" />
            This Month's Win-Back Performance
          </HeroTitle>
          <HeroSubtitle>Real revenue generated from bringing customers back</HeroSubtitle>
          
          <HeroMetrics>
            <HeroMetricCard className="primary">
              <HeroMetricIcon>
                <DollarSign size={32} />
              </HeroMetricIcon>
              <HeroMetricContent>
                <HeroMetricValue className="revenue">
                  ${formatCurrency(analytics.campaigns?.revenue).replace('$', '')}
                </HeroMetricValue>
                <HeroMetricLabel>Win-Back Revenue</HeroMetricLabel>
                <HeroMetricTrend positive>
                  +{formatPercentage(analytics.campaigns?.roi)} ROI
                </HeroMetricTrend>
              </HeroMetricContent>
            </HeroMetricCard>
            
            <HeroMetricCard>
              <HeroMetricIcon>
                <Target size={28} />
              </HeroMetricIcon>
              <HeroMetricContent>
                <HeroMetricValue>{analytics.opportunities?.converted || 2}</HeroMetricValue>
                <HeroMetricLabel>Customers Won Back</HeroMetricLabel>
                <HeroMetricTrend positive>
                  {formatPercentage(analytics.opportunities?.conversionRate)} conversion
                </HeroMetricTrend>
              </HeroMetricContent>
            </HeroMetricCard>
            
            <HeroMetricCard>
              <HeroMetricIcon>
                <Users size={28} />
              </HeroMetricIcon>
              <HeroMetricContent>
                <HeroMetricValue>{analytics.opportunities?.total || 7}</HeroMetricValue>
                <HeroMetricLabel>Active Opportunities</HeroMetricLabel>
                <HeroMetricTrend positive>
                  ${formatCurrency(analytics.opportunities?.estimatedValue).replace('$', '')} potential
                </HeroMetricTrend>
              </HeroMetricContent>
            </HeroMetricCard>
          </HeroMetrics>
          
          <HeroStats>
            <HeroStat>
              <HeroStatValue>{analytics.campaigns?.sent || 468}</HeroStatValue>
              <HeroStatLabel>Messages Sent</HeroStatLabel>
            </HeroStat>
            <HeroStat>
              <HeroStatValue>{formatPercentage(analytics.campaigns?.openRate)}</HeroStatValue>
              <HeroStatLabel>Open Rate</HeroStatLabel>
            </HeroStat>
            <HeroStat>
              <HeroStatValue>${formatCurrency((analytics.campaigns?.revenue || 156000) - (analytics.campaigns?.cost || 12800)).replace('$', '')}</HeroStatValue>
              <HeroStatLabel>Net Profit</HeroStatLabel>
            </HeroStat>
          </HeroStats>
        </HeroContent>
      </HeroSection>

      {/* Key Metrics */}
      <MetricsGrid>
        <MetricCard>
          <MetricHeader>
            <MetricIcon color="#3498db">
              <Target size={24} />
            </MetricIcon>
            <MetricTitle>Active Opportunities</MetricTitle>
          </MetricHeader>
          <MetricValue>{analytics.opportunities?.total || 0}</MetricValue>
          <MetricChange positive>
            <ArrowUpRight size={16} />
            {analytics.opportunities?.new || 0} new this {selectedPeriod}
          </MetricChange>
        </MetricCard>

        <MetricCard>
          <MetricHeader>
            <MetricIcon color="#27ae60">
              <DollarSign size={24} />
            </MetricIcon>
            <MetricTitle>Estimated Revenue</MetricTitle>
          </MetricHeader>
          <MetricValue>{formatCurrency(analytics.opportunities?.estimatedValue)}</MetricValue>
          <MetricChange positive>
            <ArrowUpRight size={16} />
            ROI: {formatPercentage(analytics.campaigns?.roi)}
          </MetricChange>
        </MetricCard>

        <MetricCard>
          <MetricHeader>
            <MetricIcon color="#e67e22">
              <TrendingUp size={24} />
            </MetricIcon>
            <MetricTitle>Conversion Rate</MetricTitle>
          </MetricHeader>
          <MetricValue>{formatPercentage(analytics.opportunities?.conversionRate)}</MetricValue>
          <MetricChange positive>
            <ArrowUpRight size={16} />
            {analytics.opportunities?.converted || 0} converted
          </MetricChange>
        </MetricCard>

        <MetricCard>
          <MetricHeader>
            <MetricIcon color="#9b59b6">
              <Mail size={24} />
            </MetricIcon>
            <MetricTitle>Campaign Performance</MetricTitle>
          </MetricHeader>
          <MetricValue>{formatPercentage(analytics.campaigns?.openRate)}</MetricValue>
          <MetricChange positive>
            <ArrowUpRight size={16} />
            {analytics.campaigns?.sent || 0} messages sent
          </MetricChange>
        </MetricCard>
      </MetricsGrid>

      <ContentGrid>
        <MainContent>
          {/* Top Opportunities */}
          <Card>
            <CardHeader>
              <CardTitle>High-Value Opportunities</CardTitle>
              <ActionButton>
                <Eye size={16} />
                View All
              </ActionButton>
            </CardHeader>
            {opportunitiesLoading ? (
              <LoadingSpinner text="Loading opportunities..." />
            ) : (
              <OpportunityList>
                {opportunities.slice(0, 8).map((opportunity) => (
                  <OpportunityItem key={opportunity.id}>
                    <PriorityIndicator priority={opportunity.priority} />
                    <OpportunityAvatar>
                      {getCustomerInitials(opportunity.customerName)}
                    </OpportunityAvatar>
                    <OpportunityDetails>
                      <OpportunityName>{opportunity.customerName}</OpportunityName>
                      <OpportunityMeta>
                        {opportunity.year} {opportunity.make} {opportunity.model} • 
                        <StatusBadge status={opportunity.status}>
                          {opportunity.status.charAt(0).toUpperCase() + opportunity.status.slice(1)}
                        </StatusBadge>
                        {opportunity.isOverdue && (
                          <StatusBadge status="overdue">
                            <AlertCircle size={12} />
                            Overdue
                          </StatusBadge>
                        )}
                      </OpportunityMeta>
                    </OpportunityDetails>
                    <OpportunityValue>
                      <OpportunityAmount>
                        {formatCurrency(opportunity.estimatedValue)}
                      </OpportunityAmount>
                      <OpportunityScore>
                        {(opportunity.readinessScore * 100).toFixed(0)}% ready
                      </OpportunityScore>
                    </OpportunityValue>
                  </OpportunityItem>
                ))}
              </OpportunityList>
            )}
          </Card>

          {/* Campaign Performance */}
          <Card>
            <CardHeader>
              <CardTitle>Campaign Performance</CardTitle>
              <ActionButton>
                <Filter size={16} />
                Filter
              </ActionButton>
            </CardHeader>
            <MetricsGrid style={{ marginBottom: 0 }}>
              <div>
                <MetricTitle>Messages Sent</MetricTitle>
                <MetricValue style={{ fontSize: '24px' }}>
                  {analytics.campaigns?.sent || 0}
                </MetricValue>
              </div>
              <div>
                <MetricTitle>Open Rate</MetricTitle>
                <MetricValue style={{ fontSize: '24px' }}>
                  {formatPercentage(analytics.campaigns?.openRate)}
                </MetricValue>
              </div>
              <div>
                <MetricTitle>Response Rate</MetricTitle>
                <MetricValue style={{ fontSize: '24px' }}>
                  {formatPercentage((analytics.campaigns?.clicked || 0) / (analytics.campaigns?.sent || 1) * 100)}
                </MetricValue>
              </div>
              <div>
                <MetricTitle>Revenue Generated</MetricTitle>
                <MetricValue style={{ fontSize: '24px' }}>
                  {formatCurrency(analytics.campaigns?.revenue)}
                </MetricValue>
              </div>
            </MetricsGrid>
          </Card>
        </MainContent>

        <Sidebar>
          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <ActionButton style={{ width: '100%' }}>
                <Zap size={16} />
                Update Equity Values
              </ActionButton>
              <ActionButton 
                style={{ width: '100%', background: '#27ae60' }}
                onClick={() => setShowCampaignSender(true)}
              >
                <Mail size={16} />
                Launch Campaign
              </ActionButton>
              <ActionButton style={{ width: '100%', background: '#17a2b8' }}>
                <Calendar size={16} />
                Schedule Follow-ups
              </ActionButton>
              <ActionButton style={{ width: '100%', background: '#6c757d' }}>
                <CheckSquare size={16} />
                Review Conversions
              </ActionButton>
            </div>
          </Card>

          {/* Recent Activity */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
            </CardHeader>
            <div style={{ fontSize: '14px', color: '#6c757d' }}>
              <div style={{ marginBottom: '12px' }}>
                <strong>Sarah Johnson</strong> responded to equity alert
                <div style={{ fontSize: '12px', opacity: 0.7 }}>2 hours ago</div>
              </div>
              <div style={{ marginBottom: '12px' }}>
                <strong>Mike Wilson</strong> scheduled test drive
                <div style={{ fontSize: '12px', opacity: 0.7 }}>4 hours ago</div>
              </div>
              <div style={{ marginBottom: '12px' }}>
                <strong>Campaign "Spring Upgrade"</strong> sent to 45 customers
                <div style={{ fontSize: '12px', opacity: 0.7 }}>1 day ago</div>
              </div>
              <div>
                <strong>Jennifer Davis</strong> converted - purchased 2024 RAV4
                <div style={{ fontSize: '12px', opacity: 0.7 }}>2 days ago</div>
              </div>
            </div>
          </Card>

          {/* Performance Summary */}
          <Card>
            <CardHeader>
              <CardTitle>This Month Summary</CardTitle>
            </CardHeader>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div style={{ display: 'flex', justifyContent: 'between' }}>
                <span>Win-Back Revenue:</span>
                <strong>{formatCurrency(analytics.campaigns?.revenue)}</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'between' }}>
                <span>Marketing Spend:</span>
                <strong>{formatCurrency(analytics.campaigns?.cost)}</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'between' }}>
                <span>Net Profit:</span>
                <strong style={{ color: '#28a745' }}>
                  {formatCurrency((analytics.campaigns?.revenue || 0) - (analytics.campaigns?.cost || 0))}
                </strong>
              </div>
              <hr style={{ margin: '8px 0', border: 'none', borderTop: '1px solid #e9ecef' }} />
              <div style={{ display: 'flex', justifyContent: 'between' }}>
                <span>ROI:</span>
                <strong style={{ color: '#28a745' }}>
                  {formatPercentage(analytics.campaigns?.roi)}
                </strong>
              </div>
            </div>
          </Card>
        </Sidebar>
      </ContentGrid>

      {/* Campaign Sender Modal */}
      <CampaignSender
        isOpen={showCampaignSender}
        onClose={() => setShowCampaignSender(false)}
        opportunities={opportunities}
      />
    </DashboardContainer>
  );
};

export default WinBackDashboard;
