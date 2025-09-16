import React, { useState } from 'react';
import styled from 'styled-components';
import { useParams, useNavigate } from 'react-router-dom';
import { useQuery } from 'react-query';
import { 
  ArrowLeft, 
  Car, 
  Calendar, 
  Gauge, 
  DollarSign, 
  MapPin,
  Eye,
  Edit,
  Share2,
  Heart,
  Phone,
  Mail
} from 'lucide-react';
import api from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';

const PageContainer = styled.div`
  padding: 24px;
  max-width: 1200px;
  margin: 0 auto;
`;

const BackButton = styled.button`
  display: flex;
  align-items: center;
  gap: 8px;
  background: none;
  border: none;
  color: #007bff;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  margin-bottom: 24px;
  padding: 8px 0;
  
  &:hover {
    color: #0056b3;
  }
`;

const VehicleHeader = styled.div`
  background: white;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  padding: 32px;
  margin-bottom: 24px;
`;

const HeaderTop = styled.div`
  display: flex;
  justify-content: between;
  align-items: flex-start;
  margin-bottom: 24px;
`;

const VehicleTitle = styled.div`
  flex: 1;
`;

const VehicleName = styled.h1`
  font-size: 32px;
  font-weight: 700;
  color: #2c3e50;
  margin: 0 0 8px 0;
`;

const VehicleSubtitle = styled.p`
  font-size: 16px;
  color: #6c757d;
  margin: 0;
`;

const HeaderActions = styled.div`
  display: flex;
  gap: 12px;
`;

const ActionButton = styled.button`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px 16px;
  background: ${props => props.primary ? '#007bff' : '#f8f9fa'};
  color: ${props => props.primary ? 'white' : '#495057'};
  border: 1px solid ${props => props.primary ? '#007bff' : '#dee2e6'};
  border-radius: 8px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
  
  &:hover {
    background: ${props => props.primary ? '#0056b3' : '#e9ecef'};
    transform: translateY(-1px);
  }
`;

const VehicleStats = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 24px;
`;

const StatCard = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 16px;
  background: #f8f9fa;
  border-radius: 8px;
`;

const StatIcon = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  background: #007bff;
  color: white;
  border-radius: 8px;
`;

const StatContent = styled.div``;

const StatLabel = styled.div`
  font-size: 12px;
  color: #6c757d;
  font-weight: 500;
  text-transform: uppercase;
  margin-bottom: 4px;
`;

const StatValue = styled.div`
  font-size: 18px;
  font-weight: 600;
  color: #2c3e50;
`;

const ContentGrid = styled.div`
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 24px;
`;

const MainContent = styled.div`
  background: white;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  padding: 32px;
`;

const Sidebar = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
`;

const SidebarCard = styled.div`
  background: white;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  padding: 24px;
`;

const SidebarTitle = styled.h3`
  font-size: 18px;
  font-weight: 600;
  color: #2c3e50;
  margin: 0 0 16px 0;
`;

const ContactInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const ContactItem = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px;
  background: #f8f9fa;
  border-radius: 8px;
`;

const PlaceholderImage = styled.div`
  width: 100%;
  height: 300px;
  background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #6c757d;
  font-size: 16px;
  margin-bottom: 24px;
`;

const DetailsSection = styled.div`
  margin-bottom: 32px;
`;

const SectionTitle = styled.h2`
  font-size: 24px;
  font-weight: 600;
  color: #2c3e50;
  margin: 0 0 16px 0;
`;

const DetailsList = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 16px;
`;

const DetailItem = styled.div`
  display: flex;
  justify-content: between;
  padding: 12px 0;
  border-bottom: 1px solid #f8f9fa;
`;

const DetailLabel = styled.span`
  font-weight: 500;
  color: #6c757d;
`;

const DetailValue = styled.span`
  font-weight: 600;
  color: #2c3e50;
`;

const VehicleDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const { data: vehicle, isLoading, error } = useQuery(
    ['vehicle', id],
    async () => {
      const response = await api.get(`/inventory/${id}`);
      return response.data;
    },
    {
      enabled: !!id,
    }
  );

  if (isLoading) {
    return <LoadingSpinner text="Loading vehicle details..." />;
  }

  if (error) {
    return (
      <PageContainer>
        <BackButton onClick={() => navigate(-1)}>
          <ArrowLeft size={16} />
          Go Back
        </BackButton>
        <div style={{ textAlign: 'center', padding: '60px 20px' }}>
          <h2>Vehicle Not Found</h2>
          <p>The vehicle you're looking for doesn't exist or you don't have permission to view it.</p>
          <ActionButton primary onClick={() => navigate('/inventory')}>
            View All Inventory
          </ActionButton>
        </div>
      </PageContainer>
    );
  }

  return (
    <PageContainer>
      <BackButton onClick={() => navigate(-1)}>
        <ArrowLeft size={16} />
        Back to Search Results
      </BackButton>

      <VehicleHeader>
        <HeaderTop>
          <VehicleTitle>
            <VehicleName>
              {vehicle.year} {vehicle.make} {vehicle.model}
            </VehicleName>
            <VehicleSubtitle>
              {vehicle.trim} • VIN: {vehicle.vin}
            </VehicleSubtitle>
          </VehicleTitle>
          <HeaderActions>
            <ActionButton>
              <Heart size={16} />
              Save
            </ActionButton>
            <ActionButton>
              <Share2 size={16} />
              Share
            </ActionButton>
            <ActionButton primary>
              <Edit size={16} />
              Edit Details
            </ActionButton>
          </HeaderActions>
        </HeaderTop>

        <VehicleStats>
          <StatCard>
            <StatIcon>
              <DollarSign size={20} />
            </StatIcon>
            <StatContent>
              <StatLabel>Price</StatLabel>
              <StatValue>${vehicle.price?.toLocaleString()}</StatValue>
            </StatContent>
          </StatCard>

          <StatCard>
            <StatIcon>
              <Gauge size={20} />
            </StatIcon>
            <StatContent>
              <StatLabel>Mileage</StatLabel>
              <StatValue>{vehicle.mileage?.toLocaleString()} mi</StatValue>
            </StatContent>
          </StatCard>

          <StatCard>
            <StatIcon>
              <Calendar size={20} />
            </StatIcon>
            <StatContent>
              <StatLabel>Days on Lot</StatLabel>
              <StatValue>{vehicle.daysOnLot || 0} days</StatValue>
            </StatContent>
          </StatCard>

          <StatCard>
            <StatIcon>
              <MapPin size={20} />
            </StatIcon>
            <StatContent>
              <StatLabel>Status</StatLabel>
              <StatValue style={{ 
                color: vehicle.status === 'available' ? '#28a745' : 
                       vehicle.status === 'sold' ? '#dc3545' : '#ffc107'
              }}>
                {vehicle.status?.charAt(0).toUpperCase() + vehicle.status?.slice(1)}
              </StatValue>
            </StatContent>
          </StatCard>
        </VehicleStats>
      </VehicleHeader>

      <ContentGrid>
        <MainContent>
          <PlaceholderImage>
            <Car size={48} />
            <span style={{ marginLeft: '12px' }}>Vehicle Photos Coming Soon</span>
          </PlaceholderImage>

          <DetailsSection>
            <SectionTitle>Vehicle Details</SectionTitle>
            <DetailsList>
              <DetailItem>
                <DetailLabel>Make</DetailLabel>
                <DetailValue>{vehicle.make}</DetailValue>
              </DetailItem>
              <DetailItem>
                <DetailLabel>Model</DetailLabel>
                <DetailValue>{vehicle.model}</DetailValue>
              </DetailItem>
              <DetailItem>
                <DetailLabel>Year</DetailLabel>
                <DetailValue>{vehicle.year}</DetailValue>
              </DetailItem>
              <DetailItem>
                <DetailLabel>Trim</DetailLabel>
                <DetailValue>{vehicle.trim}</DetailValue>
              </DetailItem>
              <DetailItem>
                <DetailLabel>Color</DetailLabel>
                <DetailValue>{vehicle.color}</DetailValue>
              </DetailItem>
              <DetailItem>
                <DetailLabel>VIN</DetailLabel>
                <DetailValue>{vehicle.vin}</DetailValue>
              </DetailItem>
              <DetailItem>
                <DetailLabel>Mileage</DetailLabel>
                <DetailValue>{vehicle.mileage?.toLocaleString()} miles</DetailValue>
              </DetailItem>
              <DetailItem>
                <DetailLabel>Price</DetailLabel>
                <DetailValue>${vehicle.price?.toLocaleString()}</DetailValue>
              </DetailItem>
              {vehicle.cost && (
                <DetailItem>
                  <DetailLabel>Cost</DetailLabel>
                  <DetailValue>${vehicle.cost?.toLocaleString()}</DetailValue>
                </DetailItem>
              )}
              <DetailItem>
                <DetailLabel>Days on Lot</DetailLabel>
                <DetailValue>{vehicle.daysOnLot || 0} days</DetailValue>
              </DetailItem>
              <DetailItem>
                <DetailLabel>Status</DetailLabel>
                <DetailValue>{vehicle.status}</DetailValue>
              </DetailItem>
            </DetailsList>
          </DetailsSection>
        </MainContent>

        <Sidebar>
          <SidebarCard>
            <SidebarTitle>Contact Sales</SidebarTitle>
            <ContactInfo>
              <ContactItem>
                <Phone size={16} />
                <div>
                  <div style={{ fontWeight: '500' }}>Call Dealership</div>
                  <div style={{ fontSize: '13px', color: '#6c757d' }}>(816) 555-0123</div>
                </div>
              </ContactItem>
              <ContactItem>
                <Mail size={16} />
                <div>
                  <div style={{ fontWeight: '500' }}>Email Sales</div>
                  <div style={{ fontSize: '13px', color: '#6c757d' }}>sales@randycurnow.com</div>
                </div>
              </ContactItem>
            </ContactInfo>
            <ActionButton primary style={{ width: '100%', marginTop: '16px' }}>
              Schedule Test Drive
            </ActionButton>
          </SidebarCard>

          <SidebarCard>
            <SidebarTitle>Quick Actions</SidebarTitle>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <ActionButton style={{ width: '100%' }}>
                <Eye size={16} />
                View History
              </ActionButton>
              <ActionButton style={{ width: '100%' }}>
                <Edit size={16} />
                Update Price
              </ActionButton>
              <ActionButton style={{ width: '100%' }}>
                <Calendar size={16} />
                Schedule Service
              </ActionButton>
            </div>
          </SidebarCard>
        </Sidebar>
      </ContentGrid>
    </PageContainer>
  );
};

export default VehicleDetailPage;

