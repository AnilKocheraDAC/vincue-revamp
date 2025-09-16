import React from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import styled from 'styled-components';
import Header from './Header';
import { useAuth } from '../hooks/useAuth';

const LayoutContainer = styled.div`
  min-height: 100vh;
  background: #f8f9fa;
  display: flex;
  flex-direction: column;
`;

const MainContent = styled.main`
  flex: 1;
  padding-top: 94px; // Two-row header height (52px + 42px)
  min-height: calc(100vh - 94px);
`;

const ContentArea = styled.div`
  padding: ${props => props.theme.spacing[8]};
  max-width: 1600px; // Wider content area since no sidebar
  margin: 0 auto;
  
  @media (max-width: ${props => props.theme.breakpoints.md}) {
    padding: ${props => props.theme.spacing[6]} ${props => props.theme.spacing[4]};
  }
`;

const PageHeader = styled.div`
  margin-bottom: ${props => props.theme.spacing[8]};
`;

const PageTitle = styled.h1`
  font-size: ${props => props.theme.fontSizes['3xl']};
  font-weight: ${props => props.theme.fontWeights.bold};
  color: ${props => props.theme.colors.textPrimary};
  margin-bottom: ${props => props.theme.spacing[2]};
`;

const PageSubtitle = styled.p`
  font-size: ${props => props.theme.fontSizes.lg};
  color: ${props => props.theme.colors.textSecondary};
  margin: 0;
`;

const Layout = () => {
  const location = useLocation();

  const getPageTitle = () => {
    const path = location.pathname;
    if (path === '/dashboard') return 'Dashboard';
    if (path.includes('/inventory')) return 'Vehicle Appraisals';
    if (path.includes('/users')) return 'User Management';
    if (path.includes('/reports')) return 'Reports';
    if (path.includes('/system-reports')) return 'System Reports';
    return 'VINCUE';
  };

  const getPageSubtitle = () => {
    const path = location.pathname;
    if (path === '/dashboard') return 'Welcome back! Here\'s what\'s happening at Randy Curnow Buick GMC Kansas City.';
    if (path.includes('/inventory')) return 'Manage your vehicle inventory and appraisals';
    if (path.includes('/users')) return 'Manage team members and permissions';
    if (path.includes('/reports')) return 'View sales and performance reports';
    if (path.includes('/system-reports')) return 'System analytics and audit logs';
    return '';
  };

  return (
    <LayoutContainer>
      <Header />
      <MainContent>
        <ContentArea>
          <Outlet />
        </ContentArea>
      </MainContent>
    </LayoutContainer>
  );
};

export default Layout;