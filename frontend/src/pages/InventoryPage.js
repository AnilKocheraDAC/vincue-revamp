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

const InventoryGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: ${props => props.theme.spacing[6]};
`;

const VehicleCard = styled.div`
  background: ${props => props.theme.colors.white};
  border-radius: ${props => props.theme.borderRadius.lg};
  box-shadow: ${props => props.theme.shadows.base};
  overflow: hidden;
  transition: ${props => props.theme.transitions.base};

  &:hover {
    box-shadow: ${props => props.theme.shadows.lg};
  }
`;

const VehicleImage = styled.div`
  height: 200px;
  background: ${props => props.theme.colors.lightGray};
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${props => props.theme.colors.textSecondary};
`;

const VehicleDetails = styled.div`
  padding: ${props => props.theme.spacing[5]};
`;

const VehicleTitle = styled.h3`
  margin: 0 0 ${props => props.theme.spacing[2]} 0;
  color: ${props => props.theme.colors.textPrimary};
`;

const VehicleInfo = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: ${props => props.theme.spacing[2]};
`;

const Price = styled.div`
  font-size: ${props => props.theme.fontSizes.xl};
  font-weight: ${props => props.theme.fontWeights.bold};
  color: ${props => props.theme.colors.primary};
`;

const DaysOnLot = styled.div`
  font-size: ${props => props.theme.fontSizes.sm};
  color: ${props => props.theme.colors.textSecondary};
`;

const VehicleSpecs = styled.div`
  font-size: ${props => props.theme.fontSizes.sm};
  color: ${props => props.theme.colors.textSecondary};
  line-height: ${props => props.theme.lineHeights.relaxed};
`;

const InventoryPage = () => {
  const { data: inventoryData, isLoading, error } = useQuery(
    'inventory',
    async () => {
      const response = await api.get('/inventory');
      return response.data;
    }
  );

  if (isLoading) return <LoadingSpinner />;
  if (error) return <div>Error loading inventory</div>;

  return (
    <PageContainer>
      <PageTitle>Vehicle Inventory</PageTitle>
      
      <InventoryGrid>
        {inventoryData?.data?.map((vehicle) => (
          <VehicleCard key={vehicle.id}>
            <VehicleImage>
              {vehicle.images?.[0] ? (
                <img src={vehicle.images[0]} alt={`${vehicle.year} ${vehicle.make} ${vehicle.model}`} />
              ) : (
                'No Image Available'
              )}
            </VehicleImage>
            
            <VehicleDetails>
              <VehicleTitle>
                {vehicle.year} {vehicle.make} {vehicle.model} {vehicle.trim}
              </VehicleTitle>
              
              <VehicleInfo>
                <Price>${vehicle.price?.toLocaleString()}</Price>
                <DaysOnLot>{vehicle.daysOnLot} days on lot</DaysOnLot>
              </VehicleInfo>
              
              <VehicleSpecs>
                <div>VIN: {vehicle.vin}</div>
                <div>Mileage: {vehicle.mileage?.toLocaleString()} miles</div>
                <div>Color: {vehicle.color}</div>
                <div>Status: {vehicle.status}</div>
              </VehicleSpecs>
            </VehicleDetails>
          </VehicleCard>
        ))}
      </InventoryGrid>
    </PageContainer>
  );
};

export default InventoryPage;