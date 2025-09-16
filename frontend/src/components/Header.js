import React, { useState } from 'react';
import styled from 'styled-components';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import GlobalSearch from './GlobalSearch';
import { 
  Search, 
  Bell, 
  Settings, 
  User, 
  ChevronDown, 
  LogOut,
  Users,
  BarChart3,
  Car,
  Home,
  Menu,
  TrendingUp,
  FileText,
  Database,
  MessageSquare,
  HelpCircle,
  Shield,
  Zap,
  Target
} from 'lucide-react';

// Two-row header matching real VINCUE interface
const HeaderContainer = styled.header`
  background: #1a1a1a;
  color: white;
  padding: 0;
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: ${props => props.theme.zIndex.fixed};
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
`;

// Top row with icons and search
const TopHeaderRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 ${props => props.theme.spacing[6]};
  height: 52px; /* Increased height for better spacing */
  background: #1a1a1a;
  border-bottom: 1px solid #333;
  position: relative; /* For proper search bar positioning */
`;

// Bottom row with navigation dropdowns
const BottomHeaderRow = styled.div`
  display: flex;
  align-items: center;
  padding: 0 ${props => props.theme.spacing[6]};
  height: 42px; /* Increased height for better spacing */
  background: #2c2c2c;
  border-bottom: 1px solid #444;
`;

// Top row components
const LeftIconSection = styled.div`
  display: flex;
  align-items: center;
  gap: ${props => props.theme.spacing[4]};
`;

const VincueLogo = styled(Link)`
  display: flex;
  align-items: center;
  gap: ${props => props.theme.spacing[2]};
  text-decoration: none;
  margin-right: ${props => props.theme.spacing[6]};
`;

const LogoText = styled.div`
  font-family: ${props => props.theme.fonts.primary};
  font-size: 22px;
  font-weight: ${props => props.theme.fontWeights.bold};
  color: white;
  letter-spacing: 0.5px;
`;

const TopIconButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  background: transparent;
  color: rgba(255, 255, 255, 0.8);
  border: none;
  cursor: pointer;
  transition: ${props => props.theme.transitions.base};
  position: relative;

  &:hover {
    color: white;
    background: rgba(255, 255, 255, 0.1);
    border-radius: 4px;
  }

  svg {
    width: 18px;
    height: 18px;
  }
`;

// Centered search bar
const CentralSearchContainer = styled.div`
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%); /* Perfect vertical centering */
  width: 500px;
  max-width: 40vw;
  
  @media (max-width: ${props => props.theme.breakpoints.lg}) {
    width: 400px;
    max-width: 35vw;
  }
  
  @media (max-width: ${props => props.theme.breakpoints.md}) {
    width: 300px;
    max-width: 30vw;
  }
`;

const SearchInput = styled.input`
  background: transparent;
  border: none;
  color: white;
  width: 100%;
  margin-left: ${props => props.theme.spacing[2]};
  font-size: 14px;
  
  &::placeholder {
    color: rgba(255, 255, 255, 0.6);
    font-size: 14px;
  }
  
  &:focus {
    outline: none;
  }
`;

const RightIconSection = styled.div`
  display: flex;
  align-items: center;
  gap: ${props => props.theme.spacing[3]};
`;

// Bottom navigation row
const NavigationContainer = styled.nav`
  display: flex;
  align-items: center;
  gap: ${props => props.theme.spacing[1]};
`;

const NavItem = styled.div`
  position: relative;
`;

const NavDropdownButton = styled.button`
  display: flex;
  align-items: center;
  gap: ${props => props.theme.spacing[2]};
  color: rgba(255, 255, 255, 0.9);
  background: transparent;
  border: none;
  padding: ${props => props.theme.spacing[2]} ${props => props.theme.spacing[4]};
  border-radius: 4px;
  transition: ${props => props.theme.transitions.base};
  font-weight: ${props => props.theme.fontWeights.medium};
  font-size: 14px;
  cursor: pointer;
  white-space: nowrap;

  &:hover, &.active {
    background: rgba(255, 255, 255, 0.1);
    color: white;
  }

  svg {
    width: 14px;
    height: 14px;
  }
`;

// Dropdown Menu
const DropdownMenu = styled.div`
  position: absolute;
  top: 100%;
  left: 0;
  background: white;
  border-radius: 6px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  min-width: 220px;
  margin-top: 4px;
  z-index: ${props => props.theme.zIndex.dropdown};
  display: ${props => props.isOpen ? 'block' : 'none'};
  border: 1px solid #e1e1e1;
  overflow: hidden;
`;

const DropdownItem = styled(Link)`
  display: flex;
  align-items: center;
  gap: ${props => props.theme.spacing[3]};
  width: 100%;
  padding: ${props => props.theme.spacing[3]} ${props => props.theme.spacing[4]};
  background: transparent;
  color: ${props => props.theme.colors.textPrimary};
  text-decoration: none;
  border: none;
  transition: ${props => props.theme.transitions.base};
  font-size: 14px;

  &:hover {
    background: #f8f9fa;
  }

  svg {
    width: 16px;
    height: 16px;
    color: #666;
  }
`;

// User section in top right
const UserSection = styled.div`
  display: flex;
  align-items: center;
  gap: ${props => props.theme.spacing[2]};
  margin-left: ${props => props.theme.spacing[4]};
`;

const UserAvatar = styled.div`
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background: #444;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 11px;
  font-weight: ${props => props.theme.fontWeights.bold};
`;

const UserInfo = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  margin-right: ${props => props.theme.spacing[2]};
  
  @media (max-width: ${props => props.theme.breakpoints.md}) {
    display: none;
  }
`;

const UserName = styled.div`
  font-size: 13px;
  font-weight: ${props => props.theme.fontWeights.medium};
  color: white;
  line-height: 1.2;
`;

const UserRole = styled.div`
  font-size: 11px;
  color: rgba(255, 255, 255, 0.7);
  line-height: 1.2;
`;

const UserDropdown = styled.div`
  position: relative;
`;

const UserButton = styled.button`
  display: flex;
  align-items: center;
  gap: ${props => props.theme.spacing[1]};
  background: transparent;
  color: rgba(255, 255, 255, 0.8);
  padding: ${props => props.theme.spacing[1]};
  border-radius: 4px;
  transition: ${props => props.theme.transitions.base};
  border: none;
  cursor: pointer;

  &:hover {
    background: rgba(255, 255, 255, 0.1);
    color: white;
  }

  svg {
    width: 14px;
    height: 14px;
  }
`;

const UserDropdownMenu = styled.div`
  position: absolute;
  top: 100%;
  right: 0;
  background: white;
  border-radius: 6px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  min-width: 180px;
  margin-top: 4px;
  z-index: ${props => props.theme.zIndex.dropdown};
  display: ${props => props.isOpen ? 'block' : 'none'};
  border: 1px solid #e1e1e1;
  overflow: hidden;
`;

const UserDropdownItem = styled.button`
  display: flex;
  align-items: center;
  gap: ${props => props.theme.spacing[3]};
  width: 100%;
  padding: ${props => props.theme.spacing[3]} ${props => props.theme.spacing[4]};
  background: transparent;
  color: ${props => props.theme.colors.textPrimary};
  text-align: left;
  border: none;
  transition: ${props => props.theme.transitions.base};
  font-size: 14px;
  cursor: pointer;

  &:hover {
    background: #f8f9fa;
  }

  svg {
    width: 16px;
    height: 16px;
    color: #666;
  }
`;

const NotificationBadge = styled.div`
  position: absolute;
  top: -4px;
  right: -4px;
  width: 16px;
  height: 16px;
  background: ${props => props.theme.colors.primary};
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 10px;
  font-weight: ${props => props.theme.fontWeights.bold};
  color: white;
  border: 2px solid #1a1a1a;
  z-index: 10;
`;

const Header = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [dropdowns, setDropdowns] = useState({
    myDealership: false,
    enterpriseView: false,
    vehicleAppraisals: false,
    acquireVehicles: false,
    reports: false,
    admin: false,
    system: false,
    systemReports: false,
    resources: false,
    userMenu: false
  });

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const toggleDropdown = (name) => {
    setDropdowns(prev => ({
      ...Object.keys(prev).reduce((acc, key) => ({ ...acc, [key]: false }), {}),
      [name]: !prev[name]
    }));
  };

  const closeDropdowns = () => {
    setDropdowns(prev => Object.keys(prev).reduce((acc, key) => ({ ...acc, [key]: false }), {}));
  };

  const getUserInitials = () => {
    if (!user) return 'U';
    const firstInitial = user.firstName?.charAt(0) || '';
    const lastInitial = user.lastName?.charAt(0) || '';
    return (firstInitial + lastInitial).toUpperCase() || 'U';
  };

  const formatRole = (role) => {
    if (role === 'admin') return 'Administrator';
    if (role === 'team_member') return 'Team Member';
    return role;
  };

  // Close dropdowns when clicking outside
  React.useEffect(() => {
    const handleClickOutside = () => closeDropdowns();
    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, []);

  const topIconButtons = [
    { icon: Menu, title: 'Menu' },
    { icon: Car, title: 'Vehicles' },
    { icon: Database, title: 'Inventory' },
    { icon: FileText, title: 'Documents' },
  ];

  const navigationItems = [
            {
          key: 'myDealership',
          label: 'My Dealership',
          dropdownItems: [
            { label: 'Dashboard', path: '/dashboard', icon: Home },
            { label: 'Dashboard Revamp', path: '/dashboardRevamp', icon: TrendingUp },
            { label: 'Win-Back Engine', path: '/winback', icon: Target },
            { label: 'Overview', path: '/dashboard/overview', icon: TrendingUp },
            { label: 'Analytics', path: '/dashboard/analytics', icon: BarChart3 }
          ]
        },
    {
      key: 'enterpriseView',
      label: 'Enterprise View',
      show: user?.role === 'admin',
      dropdownItems: [
        { label: 'All Locations', path: '/enterprise/locations', icon: Database },
        { label: 'Performance', path: '/enterprise/performance', icon: TrendingUp },
        { label: 'Comparisons', path: '/enterprise/compare', icon: BarChart3 }
      ]
    },
    {
      key: 'vehicleAppraisals',
      label: 'Vehicle Appraisals',
      dropdownItems: [
        { label: 'All Vehicles', path: '/inventory', icon: Car },
        { label: 'New Appraisals', path: '/inventory/new', icon: FileText },
        { label: 'Pending Review', path: '/inventory/pending', icon: HelpCircle },
        { label: 'Completed', path: '/inventory/completed', icon: Shield }
      ]
    },
    {
      key: 'acquireVehicles',
      label: 'Acquire Vehicles',
      dropdownItems: [
        { label: 'Trade-ins', path: '/acquire/trade-ins', icon: Car },
        { label: 'Auctions', path: '/acquire/auctions', icon: TrendingUp },
        { label: 'Direct Purchase', path: '/acquire/direct', icon: Database }
      ]
    },
    {
      key: 'reports',
      label: 'Reports',
      dropdownItems: [
        { label: 'Sales Reports', path: '/reports/sales', icon: TrendingUp },
        { label: 'Inventory Reports', path: '/reports/inventory', icon: Database },
        { label: 'Performance Reports', path: '/reports/performance', icon: BarChart3 },
        { label: 'Custom Reports', path: '/reports/custom', icon: FileText }
      ]
    },
    {
      key: 'researchMenu',
      label: 'Research Menu',
      dropdownItems: [
        { label: 'Market Data', path: '/research/market', icon: TrendingUp },
        { label: 'Vehicle History', path: '/research/history', icon: FileText },
        { label: 'Pricing Tools', path: '/research/pricing', icon: Database }
      ]
    },
    {
      key: 'admin',
      label: 'Admin',
      show: user?.role === 'admin',
      dropdownItems: [
        { label: 'User Management', path: '/users', icon: Users },
        { label: 'Permissions', path: '/users/permissions', icon: Shield },
        { label: 'Settings', path: '/settings', icon: Settings }
      ]
    },
    {
      key: 'system',
      label: 'System',
      show: user?.role === 'admin',
      dropdownItems: [
        { label: 'System Health', path: '/system/health', icon: Shield },
        { label: 'Integrations', path: '/system/integrations', icon: Database },
        { label: 'Maintenance', path: '/system/maintenance', icon: Settings }
      ]
    },
    {
      key: 'systemReports',
      label: 'System Reports',
      show: user?.role === 'admin',
      dropdownItems: [
        { label: 'User Activity', path: '/system-reports/activity', icon: Users },
        { label: 'System Logs', path: '/system-reports/logs', icon: FileText },
        { label: 'Audit Trail', path: '/system-reports/audit', icon: Shield }
      ]
    },
    {
      key: 'resources',
      label: 'Resources',
      dropdownItems: [
        { label: 'Help Center', path: '/help', icon: HelpCircle },
        { label: 'Training', path: '/training', icon: FileText },
        { label: 'Support', path: '/support', icon: MessageSquare }
      ]
    }
  ];

  return (
    <HeaderContainer>
      {/* Top Row - Icons, Logo, Search, User */}
      <TopHeaderRow onClick={(e) => e.stopPropagation()}>
        {/* Left Icons and Logo */}
        <LeftIconSection>
          <VincueLogo to="/dashboard">
            <LogoText>VINCUE</LogoText>
          </VincueLogo>
          
          {topIconButtons.map((button, index) => {
            const Icon = button.icon;
            return (
              <TopIconButton key={index} title={button.title}>
                <Icon />
              </TopIconButton>
            );
          })}
        </LeftIconSection>

        {/* Centered Search Bar */}
        <CentralSearchContainer>
          <GlobalSearch />
        </CentralSearchContainer>

        {/* Right Section - Tools and User */}
        <RightIconSection>
          <TopIconButton title="XL Mode">
            <span style={{ fontSize: '12px', fontWeight: 'bold' }}>XL</span>
          </TopIconButton>
          
          <TopIconButton title="Search">
            <Search />
          </TopIconButton>
          
          <TopIconButton title="Notifications" style={{ position: 'relative' }}>
            <Bell />
            <NotificationBadge>3</NotificationBadge>
          </TopIconButton>
          
          <TopIconButton title="Settings">
            <Settings />
          </TopIconButton>
          
          <TopIconButton title="Messages">
            <MessageSquare />
          </TopIconButton>

          {/* User Section */}
          <UserSection>
            <UserAvatar>
              {getUserInitials()}
            </UserAvatar>
            <UserInfo>
              <UserName>{user?.firstName} {user?.lastName}</UserName>
              <UserRole>{formatRole(user?.role)}</UserRole>
            </UserInfo>
            
            <UserDropdown>
              <UserButton
                onClick={(e) => {
                  e.stopPropagation();
                  toggleDropdown('userMenu');
                }}
              >
                <ChevronDown />
              </UserButton>

              <UserDropdownMenu isOpen={dropdowns.userMenu}>
                <UserDropdownItem onClick={closeDropdowns}>
                  <User />
                  My Profile
                </UserDropdownItem>
                <UserDropdownItem onClick={closeDropdowns}>
                  <Settings />
                  Account Settings
                </UserDropdownItem>
                <UserDropdownItem onClick={closeDropdowns}>
                  <HelpCircle />
                  Help & Support
                </UserDropdownItem>
                <UserDropdownItem onClick={handleLogout}>
                  <LogOut />
                  Sign Out
                </UserDropdownItem>
              </UserDropdownMenu>
            </UserDropdown>
          </UserSection>
        </RightIconSection>
      </TopHeaderRow>

      {/* Bottom Row - Navigation Dropdowns */}
      <BottomHeaderRow onClick={(e) => e.stopPropagation()}>
        <NavigationContainer>
          {navigationItems.map((item) => {
            if (item.show === false) return null;
            
            return (
              <NavItem key={item.key}>
                <NavDropdownButton
                  className={location.pathname.includes(item.key) ? 'active' : ''}
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleDropdown(item.key);
                  }}
                >
                  {item.label}
                  <ChevronDown />
                </NavDropdownButton>
                
                <DropdownMenu isOpen={dropdowns[item.key]}>
                  {item.dropdownItems.map((dropdownItem) => {
                    const DropdownIcon = dropdownItem.icon;
                    return (
                      <DropdownItem 
                        key={dropdownItem.path} 
                        to={dropdownItem.path}
                        onClick={closeDropdowns}
                      >
                        <DropdownIcon />
                        {dropdownItem.label}
                      </DropdownItem>
                    );
                  })}
                </DropdownMenu>
              </NavItem>
            );
          })}
        </NavigationContainer>
      </BottomHeaderRow>
    </HeaderContainer>
  );
};

export default Header;