import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { useQuery } from 'react-query';
import { useAuth } from '../hooks/useAuth';
import api from '../services/api';
import { 
  TrendingUp, 
  CheckSquare, 
  Package, 
  Target, 
  Store,
  Car,
  DollarSign,
  Users,
  AlertTriangle,
  ArrowUp,
  ArrowDown,
  Minus,
  Clock,
  Star,
  Filter,
  Search,
  Plus,
  Eye,
  BarChart3,
  PieChart,
  Activity,
  Calendar,
  Bell,
  Settings,
  User,
  ChevronRight,
  Play,
  Pause,
  RefreshCw
} from 'lucide-react';

// Main container
const RevampContainer = styled.div`
  padding: 32px;
  background: #f8f9fa;
  min-height: calc(100vh - 94px);
  
  @media (max-width: 768px) {
    padding: 16px;
  }
`;

// Role-based header with quick actions
const RoleHeader = styled.div`
  background: #1a1a1a;
  border-radius: 8px;
  padding: 32px;
  margin-bottom: 32px;
  color: white;
  position: relative;
  border: 1px solid #333;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  
  &::after {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 3px;
    background: linear-gradient(90deg, #007bff 0%, #0056b3 100%);
    border-radius: 8px 8px 0 0;
  }
`;

const RoleInfo = styled.div`
  position: relative;
  z-index: 2;
`;

const RoleTitle = styled.h1`
  font-size: 28px;
  font-weight: 700;
  margin: 0 0 8px 0;
  display: flex;
  align-items: center;
  gap: 12px;
`;

const RoleSubtitle = styled.p`
  font-size: 16px;
  opacity: 0.9;
  margin: 0 0 20px 0;
`;

const QuickActions = styled.div`
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
`;

const QuickActionButton = styled.button`
  background: #2c2c2c;
  border: 1px solid #444;
  color: #e1e5e9;
  padding: 12px 20px;
  border-radius: 6px;
  font-weight: 500;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.2s ease;
  display: flex;
  align-items: center;
  gap: 8px;
  
  &:hover {
    background: #383838;
    border-color: #555;
    color: white;
    transform: translateY(-1px);
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
  }
  
  &:active {
    transform: translateY(0);
  }
  
  svg {
    width: 16px;
    height: 16px;
  }
`;

// Smart insights section
const SmartInsights = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 24px;
  margin-bottom: 24px;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const InsightCard = styled.div`
  background: white;
  border-radius: 8px;
  padding: 24px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  border: 1px solid #e1e5e9;
  position: relative;
  transition: all 0.2s ease;
  
  &:hover {
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.12);
    transform: translateY(-2px);
  }
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 3px;
    background: ${props => props.alert ? '#dc3545' : '#007bff'};
    border-radius: 8px 8px 0 0;
  }
`;

const InsightHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 16px;
`;

const InsightTitle = styled.h3`
  font-size: 18px;
  font-weight: 600;
  margin: 0;
  color: #2c3e50;
`;

const InsightIcon = styled.div`
  width: 36px;
  height: 36px;
  border-radius: 6px;
  background: ${props => props.alert ? '#dc3545' : '#007bff'};
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
`;

const InsightContent = styled.div`
  font-size: 14px;
  color: #495057;
  line-height: 1.6;
  margin: 12px 0;
`;

const InsightAction = styled.button`
  background: ${props => props.alert ? '#dc3545' : '#007bff'};
  color: white;
  border: none;
  padding: 10px 18px;
  border-radius: 6px;
  font-weight: 500;
  font-size: 13px;
  cursor: pointer;
  margin-top: 16px;
  display: flex;
  align-items: center;
  gap: 6px;
  transition: all 0.2s ease;
  
  &:hover {
    background: ${props => props.alert ? '#c82333' : '#0056b3'};
    transform: translateY(-1px);
    box-shadow: 0 3px 8px rgba(0, 0, 0, 0.15);
  }
  
  svg {
    width: 14px;
    height: 14px;
  }
`;

// Main dashboard grid
const DashboardGrid = styled.div`
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 24px;
  margin-bottom: 24px;
  
  @media (max-width: 1200px) {
    grid-template-columns: 1fr;
  }
`;

const MainSection = styled.div`
  background: white;
  border-radius: 8px;
  padding: 28px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  border: 1px solid #e1e5e9;
  transition: all 0.2s ease;
  
  &:hover {
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.12);
  }
`;

const SectionHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 20px;
  padding-bottom: 12px;
  border-bottom: 2px solid #f8f9fa;
`;

const SectionTitle = styled.h2`
  font-size: 20px;
  font-weight: 600;
  margin: 0;
  color: #2c3e50;
  display: flex;
  align-items: center;
  gap: 8px;
`;

const SectionActions = styled.div`
  display: flex;
  gap: 8px;
`;

const ActionButton = styled.button`
  background: #f8f9fa;
  border: 1px solid #dee2e6;
  color: #495057;
  padding: 8px 14px;
  border-radius: 6px;
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
  display: flex;
  align-items: center;
  gap: 6px;
  
  &:hover {
    background: #e9ecef;
    border-color: #adb5bd;
    color: #212529;
    transform: translateY(-1px);
  }
  
  &.primary {
    background: #007bff;
    color: white;
    border-color: #007bff;
    
    &:hover {
      background: #0056b3;
      border-color: #004085;
    }
  }
  
  svg {
    width: 14px;
    height: 14px;
  }
`;

// KPI Cards
const KPIGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 16px;
  margin-bottom: 24px;
`;

const KPICard = styled.div`
  background: ${props => props.highlight ? '#1a1a1a' : 'white'};
  color: ${props => props.highlight ? 'white' : '#2c3e50'};
  border: 1px solid ${props => props.highlight ? '#333' : '#e1e5e9'};
  border-radius: 8px;
  padding: 20px 16px;
  text-align: center;
  transition: all 0.2s ease;
  cursor: pointer;
  position: relative;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    border-color: ${props => props.highlight ? '#444' : '#007bff'};
  }
  
  ${props => props.highlight && `
    &::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      height: 3px;
      background: #007bff;
      border-radius: 8px 8px 0 0;
    }
  `}
`;

const KPIValue = styled.div`
  font-size: 24px;
  font-weight: 700;
  margin-bottom: 4px;
`;

const KPILabel = styled.div`
  font-size: 12px;
  opacity: 0.8;
  margin-bottom: 8px;
`;

const KPITrend = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  font-size: 12px;
  font-weight: 600;
`;

// Activity feed
const ActivityFeed = styled.div`
  background: white;
  border-radius: 8px;
  padding: 24px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  border: 1px solid #e1e5e9;
  height: calc(100vh - 250px);
  min-height: 600px;
  overflow-y: auto;
  transition: all 0.2s ease;
  
  &:hover {
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.12);
  }
  
  /* Custom scrollbar */
  &::-webkit-scrollbar {
    width: 6px;
  }
  
  &::-webkit-scrollbar-track {
    background: #f8f9fa;
    border-radius: 3px;
  }
  
  &::-webkit-scrollbar-thumb {
    background: #dee2e6;
    border-radius: 3px;
    
    &:hover {
      background: #adb5bd;
    }
  }
`;

const ActivityItem = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 12px 0;
  border-bottom: 1px solid #f8f9fa;
  
  &:last-child {
    border-bottom: none;
  }
`;

const ActivityAvatar = styled.div`
  width: 34px;
  height: 34px;
  border-radius: 50%;
  background: ${props => props.color || '#6c757d'};
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 12px;
  font-weight: 600;
  flex-shrink: 0;
  border: 2px solid white;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
`;

const ActivityContent = styled.div`
  flex: 1;
`;

const ActivityText = styled.div`
  font-size: 14px;
  color: #2c3e50;
  margin-bottom: 4px;
`;

const ActivityTime = styled.div`
  font-size: 12px;
  color: #6c757d;
`;

// Role selector
const RoleSelector = styled.div`
  display: flex;
  gap: 4px;
  margin-bottom: 32px;
  background: white;
  border-radius: 8px;
  padding: 4px;
  border: 1px solid #e1e5e9;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
  width: fit-content;
`;

const RoleButton = styled.button`
  background: ${props => props.active ? '#1a1a1a' : 'transparent'};
  color: ${props => props.active ? 'white' : '#495057'};
  border: none;
  padding: 12px 20px;
  border-radius: 6px;
  font-weight: 500;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.2s ease;
  position: relative;
  
  &:hover {
    background: ${props => props.active ? '#2c2c2c' : '#f8f9fa'};
    color: ${props => props.active ? 'white' : '#212529'};
  }
  
  ${props => props.active && `
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  `}
`;

const DashboardRevampPage = () => {
  const { user } = useAuth();
  const [activeRole, setActiveRole] = useState('sales');
  
  // Debug logging
  console.log('DashboardRevampPage rendering for user:', user?.firstName, user?.lastName);
  
  // Fetch dashboard data using React Query
  const { data: dashboardData, isLoading, error } = useQuery(
    ['dashboard-revamp', user?.id],
    () => api.get('/dashboard/overview').then(res => res.data),
    {
      refetchInterval: 30000, // Refresh every 30 seconds
      staleTime: 10000, // Consider data stale after 10 seconds
      enabled: !!user, // Only run query if user is available
    }
  );
  
  // Add loading and error states
  if (isLoading) {
    console.log('DashboardRevamp: Loading data...');
    return (
      <RevampContainer>
        <div style={{ textAlign: 'center', padding: '50px' }}>
          <h2>Loading Dashboard...</h2>
          <p>Please wait while we fetch your dashboard data.</p>
        </div>
      </RevampContainer>
    );
  }
  
  if (error) {
    console.error('DashboardRevamp: Error loading data:', error);
    return (
      <RevampContainer>
        <div style={{ textAlign: 'center', padding: '50px' }}>
          <h2>Error Loading Dashboard</h2>
          <p>Failed to load dashboard data: {error.message}</p>
          <button onClick={() => window.location.reload()}>Retry</button>
        </div>
      </RevampContainer>
    );
  }

  // Mock data - in real app, this would come from API
  const mockData = {
    sales: {
      title: "Sales Dashboard",
      subtitle: "Focus on leads, deals, and closing opportunities",
      quickActions: [
        { label: "New Lead", icon: Plus, action: "add-lead" },
        { label: "View Pipeline", icon: Eye, action: "pipeline" },
        { label: "Today's Appointments", icon: Calendar, action: "appointments" },
        { label: "Follow Up", icon: Bell, action: "followup" }
      ],
      insights: [
        {
          title: "Hot Lead Alert",
          content: "3 leads from yesterday haven't been contacted yet. Follow up now to increase conversion by 40%.",
          alert: true,
          action: "Contact Leads"
        },
        {
          title: "Sales Opportunity",
          content: "Your conversion rate is 15% above average this week. Keep up the momentum!",
          alert: false,
          action: "View Performance"
        }
      ],
      kpis: [
        { label: "Today's Leads", value: "12", trend: "up", change: "+3" },
        { label: "Active Deals", value: "8", trend: "stable", change: "0" },
        { label: "This Month", value: "23", trend: "up", change: "+5" },
        { label: "Conversion Rate", value: "18%", trend: "up", change: "+2%" }
      ]
    },
    manager: {
      title: "Management Dashboard", 
      subtitle: "Monitor team performance and dealership operations",
      quickActions: [
        { label: "Team Report", icon: Users, action: "team-report" },
        { label: "Inventory Review", icon: Package, action: "inventory" },
        { label: "Sales Meeting", icon: Calendar, action: "meeting" },
        { label: "Performance Review", icon: BarChart3, action: "performance" }
      ],
      insights: [
        {
          title: "Team Performance",
          content: "Sarah is 20% ahead of target this month. Consider sharing her techniques with the team.",
          alert: false,
          action: "View Details"
        },
        {
          title: "Inventory Alert",
          content: "5 vehicles have been on lot for 90+ days. Consider price adjustments or promotions.",
          alert: true,
          action: "Review Inventory"
        }
      ],
      kpis: [
        { label: "Team Sales", value: "47", trend: "up", change: "+8" },
        { label: "Avg Deal Size", value: "$42K", trend: "up", change: "+$2K" },
        { label: "Inventory Turn", value: "5.3", trend: "up", change: "+0.4" },
        { label: "Gross Profit", value: "$1.2M", trend: "up", change: "+$150K" }
      ]
    },
    admin: {
      title: "Admin Dashboard",
      subtitle: "System overview and administrative controls",
      quickActions: [
        { label: "User Management", icon: Users, action: "users" },
        { label: "System Reports", icon: BarChart3, action: "reports" },
        { label: "Settings", icon: Settings, action: "settings" },
        { label: "Backup", icon: RefreshCw, action: "backup" }
      ],
      insights: [
        {
          title: "System Health",
          content: "All systems running smoothly. Last backup completed 2 hours ago.",
          alert: false,
          action: "View Status"
        },
        {
          title: "User Activity",
          content: "Unusual login activity detected from 2 new IP addresses. Review security logs.",
          alert: true,
          action: "Security Review"
        }
      ],
      kpis: [
        { label: "Active Users", value: "12", trend: "stable", change: "0" },
        { label: "System Uptime", value: "99.9%", trend: "stable", change: "0%" },
        { label: "Data Usage", value: "2.3GB", trend: "up", change: "+0.1GB" },
        { label: "API Calls", value: "1.2K", trend: "up", change: "+200" }
      ]
    }
  };

  const currentData = mockData[activeRole];

  const getTrendIcon = (trend) => {
    switch (trend) {
      case 'up': return <ArrowUp size={12} />;
      case 'down': return <ArrowDown size={12} />;
      default: return <Minus size={12} />;
    }
  };

  const getTrendColor = (trend) => {
    switch (trend) {
      case 'up': return '#28a745';
      case 'down': return '#dc3545';
      default: return '#6c757d';
    }
  };

  return (
    <RevampContainer>
      {/* Role Selector */}
      <RoleSelector>
        <RoleButton 
          active={activeRole === 'sales'} 
          onClick={() => setActiveRole('sales')}
        >
          Sales View
        </RoleButton>
        <RoleButton 
          active={activeRole === 'manager'} 
          onClick={() => setActiveRole('manager')}
        >
          Manager View
        </RoleButton>
        <RoleButton 
          active={activeRole === 'admin'} 
          onClick={() => setActiveRole('admin')}
        >
          Admin View
        </RoleButton>
      </RoleSelector>

      {/* Role-based Header */}
      <RoleHeader>
        <RoleInfo>
          <RoleTitle>
            {activeRole === 'sales' && <Target size={28} />}
            {activeRole === 'manager' && <Users size={28} />}
            {activeRole === 'admin' && <Settings size={28} />}
            {currentData.title}
          </RoleTitle>
          <RoleSubtitle>{currentData.subtitle}</RoleSubtitle>
          <QuickActions>
            {currentData.quickActions.map((action, index) => {
              const Icon = action.icon;
              return (
                <QuickActionButton key={index}>
                  <Icon size={16} />
                  {action.label}
                </QuickActionButton>
              );
            })}
          </QuickActions>
        </RoleInfo>
      </RoleHeader>

      {/* Smart Insights */}
      <SmartInsights>
        {currentData.insights.map((insight, index) => (
          <InsightCard key={index} alert={insight.alert}>
            <InsightHeader>
              <InsightTitle>{insight.title}</InsightTitle>
              <InsightIcon alert={insight.alert}>
                {insight.alert ? <AlertTriangle size={20} /> : <Star size={20} />}
              </InsightIcon>
            </InsightHeader>
            <InsightContent>{insight.content}</InsightContent>
            <InsightAction alert={insight.alert}>
              {insight.action}
              <ChevronRight size={14} />
            </InsightAction>
          </InsightCard>
        ))}
      </SmartInsights>

      {/* Main Dashboard */}
      <DashboardGrid>
        <MainSection>
          <SectionHeader>
            <SectionTitle>
              <BarChart3 size={20} />
              Key Performance Indicators
            </SectionTitle>
            <SectionActions>
              <ActionButton>
                <Filter size={14} />
                Filter
              </ActionButton>
              <ActionButton className="primary">
                <Eye size={14} />
                Detailed View
              </ActionButton>
            </SectionActions>
          </SectionHeader>
          
          <KPIGrid>
            {currentData.kpis.map((kpi, index) => (
              <KPICard key={index} highlight={index === 0}>
                <KPIValue>{kpi.value}</KPIValue>
                <KPILabel>{kpi.label}</KPILabel>
                <KPITrend style={{ color: getTrendColor(kpi.trend) }}>
                  {getTrendIcon(kpi.trend)}
                  {kpi.change}
                </KPITrend>
              </KPICard>
            ))}
          </KPIGrid>
        </MainSection>

        <ActivityFeed>
          <SectionHeader>
            <SectionTitle>
              <Activity size={20} />
              Live Activity
            </SectionTitle>
            <SectionActions>
              <ActionButton>
                <RefreshCw size={14} />
                Refresh
              </ActionButton>
            </SectionActions>
          </SectionHeader>
          
          {/* Real activity feed from API */}
          {isLoading ? (
            <ActivityItem>
              <ActivityAvatar color="#6c757d">...</ActivityAvatar>
              <ActivityContent>
                <ActivityText>Loading activities...</ActivityText>
                <ActivityTime>Loading...</ActivityTime>
              </ActivityContent>
            </ActivityItem>
          ) : error ? (
            <ActivityItem>
              <ActivityAvatar color="#dc3545">!</ActivityAvatar>
              <ActivityContent>
                <ActivityText>Failed to load activities</ActivityText>
                <ActivityTime>Error</ActivityTime>
              </ActivityContent>
            </ActivityItem>
          ) : dashboardData?.realtimeActivity?.length > 0 ? (
            dashboardData.realtimeActivity.map((activity, index) => {
              const userInitials = activity.user ? activity.user.split(' ').map(n => n[0]).join('').toUpperCase() : '?';
              const colors = ['#4ecdc4', '#ff6b6b', '#45b7d1', '#96ceb4', '#f39c12', '#9b59b6', '#e74c3c', '#2ecc71'];
              const avatarColor = colors[index % colors.length];
              
              const formatTimeAgo = (timestamp) => {
                const now = new Date();
                const activityTime = new Date(timestamp);
                const diffInMinutes = Math.floor((now - activityTime) / (1000 * 60));
                
                if (diffInMinutes < 1) return 'Just now';
                if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
                if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)}h ago`;
                return `${Math.floor(diffInMinutes / 1440)}d ago`;
              };

              return (
                <ActivityItem key={activity.id}>
                  <ActivityAvatar color={avatarColor}>{userInitials}</ActivityAvatar>
                  <ActivityContent>
                    <ActivityText>
                      {activity.user} {activity.action} {activity.target}
                    </ActivityText>
                    <ActivityTime>{formatTimeAgo(activity.timestamp)}</ActivityTime>
                  </ActivityContent>
                </ActivityItem>
              );
            })
          ) : (
            <ActivityItem>
              <ActivityAvatar color="#6c757d">?</ActivityAvatar>
              <ActivityContent>
                <ActivityText>No recent activity</ActivityText>
                <ActivityTime>-</ActivityTime>
              </ActivityContent>
            </ActivityItem>
          )}
        </ActivityFeed>
      </DashboardGrid>
    </RevampContainer>
  );
};

export default DashboardRevampPage;
