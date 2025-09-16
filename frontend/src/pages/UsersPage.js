import React from 'react';
import styled from 'styled-components';
import { useQuery } from 'react-query';
import api from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';

const PageContainer = styled.div`
  padding: ${props => props.theme.spacing[6]};
  max-width: 1400px;
  margin: 0 auto;
`;

const PageTitle = styled.h1`
  margin-bottom: ${props => props.theme.spacing[6]};
`;

const UsersTable = styled.div`
  background: ${props => props.theme.colors.white};
  border-radius: ${props => props.theme.borderRadius.lg};
  box-shadow: ${props => props.theme.shadows.base};
  overflow: hidden;
`;

const TableHeader = styled.div`
  background: ${props => props.theme.colors.backgroundDark};
  color: ${props => props.theme.colors.textWhite};
  padding: ${props => props.theme.spacing[4]} ${props => props.theme.spacing[6]};
  font-weight: ${props => props.theme.fontWeights.semibold};
  display: grid;
  grid-template-columns: 2fr 2fr 1fr 1fr 1fr;
  gap: ${props => props.theme.spacing[4]};
`;

const TableRow = styled.div`
  padding: ${props => props.theme.spacing[4]} ${props => props.theme.spacing[6]};
  display: grid;
  grid-template-columns: 2fr 2fr 1fr 1fr 1fr;
  gap: ${props => props.theme.spacing[4]};
  border-bottom: 1px solid ${props => props.theme.colors.border};
  align-items: center;

  &:hover {
    background: ${props => props.theme.colors.backgroundLight};
  }

  &:last-child {
    border-bottom: none;
  }
`;

const StatusBadge = styled.span`
  padding: ${props => props.theme.spacing[1]} ${props => props.theme.spacing[2]};
  border-radius: ${props => props.theme.borderRadius.base};
  font-size: ${props => props.theme.fontSizes.xs};
  font-weight: ${props => props.theme.fontWeights.semibold};
  text-transform: uppercase;
  
  ${props => props.active ? `
    background: ${props.theme.colors.success};
    color: ${props.theme.colors.textWhite};
  ` : `
    background: ${props.theme.colors.darkGray};
    color: ${props.theme.colors.textWhite};
  `}
`;

const RoleBadge = styled.span`
  padding: ${props => props.theme.spacing[1]} ${props => props.theme.spacing[2]};
  border-radius: ${props => props.theme.borderRadius.base};
  font-size: ${props => props.theme.fontSizes.xs};
  font-weight: ${props => props.theme.fontWeights.semibold};
  text-transform: capitalize;
  
  ${props => props.role === 'admin' ? `
    background: ${props.theme.colors.primary};
    color: ${props.theme.colors.textWhite};
  ` : `
    background: ${props.theme.colors.blue};
    color: ${props.theme.colors.textPrimary};
  `}
`;

const UsersPage = () => {
  const { data: users, isLoading, error } = useQuery(
    'users',
    async () => {
      const response = await api.get('/users');
      return response.data;
    }
  );

  if (isLoading) return <LoadingSpinner />;
  if (error) return <div>Error loading users</div>;

  return (
    <PageContainer>
      <PageTitle>User Management</PageTitle>
      
      <UsersTable>
        <TableHeader>
          <div>Name</div>
          <div>Email</div>
          <div>Role</div>
          <div>Status</div>
          <div>Created</div>
        </TableHeader>
        
        {users?.map((user) => (
          <TableRow key={user.id}>
            <div>{user.firstName} {user.lastName}</div>
            <div>{user.email}</div>
            <div>
              <RoleBadge role={user.role}>
                {user.role.replace('_', ' ')}
              </RoleBadge>
            </div>
            <div>
              <StatusBadge active={user.isActive}>
                {user.isActive ? 'Active' : 'Inactive'}
              </StatusBadge>
            </div>
            <div>{new Date(user.createdAt).toLocaleDateString()}</div>
          </TableRow>
        ))}
      </UsersTable>
    </PageContainer>
  );
};

export default UsersPage;