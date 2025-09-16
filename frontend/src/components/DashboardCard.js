import React from 'react';
import styled from 'styled-components';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

const Card = styled.div`
  background: white;
  border: 1px solid #e1e5e9;
  border-radius: 8px;
  padding: 20px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  transition: all 0.2s ease;
  position: relative;

  &:hover {
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    transform: translateY(-1px);
  }
`;

const CardHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 8px;
`;

const CardTitle = styled.h3`
  font-size: 12px;
  font-weight: 600;
  color: #6c757d;
  margin: 0;
  text-transform: uppercase;
  letter-spacing: 0.5px;
`;

const TrendIndicator = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;
  color: ${props => {
    switch (props.trend) {
      case 'up': return '#28a745';
      case 'down': return '#dc3545';
      default: return '#6c757d';
    }
  }};
  font-size: 11px;
  font-weight: 500;
  text-transform: lowercase;
`;

const MetricValue = styled.div`
  font-size: 2.5rem;
  font-weight: 700;
  color: #212529;
  margin-bottom: 4px;
  display: flex;
  align-items: baseline;
  gap: 4px;
  line-height: 1;
`;

const MetricUnit = styled.span`
  font-size: 1rem;
  font-weight: 400;
  color: #6c757d;
  margin-left: 2px;
`;

const ComparisonText = styled.div`
  font-size: 12px;
  color: #6c757d;
  margin-top: 4px;
  font-weight: 500;
`;

const DetailRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 4px;
  font-size: 11px;
`;

const DetailLabel = styled.span`
  color: #6c757d;
  font-weight: 500;
`;

const DetailValue = styled.span`
  color: #212529;
  font-weight: 600;
`;

const DetailComparison = styled.span`
  color: #6c757d;
  font-weight: 400;
  margin-left: 8px;
`;

const DashboardCard = ({ 
  title, 
  value, 
  unit, 
  trend, 
  comparison, 
  details,
  children 
}) => {
  const getTrendIcon = (trend) => {
    switch (trend) {
      case 'up':
        return <TrendingUp size={12} />;
      case 'down':
        return <TrendingDown size={12} />;
      default:
        return <Minus size={12} />;
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        {trend && (
          <TrendIndicator trend={trend}>
            {getTrendIcon(trend)}
            {trend}
          </TrendIndicator>
        )}
        {comparison && !trend && (
          <div style={{ fontSize: '11px', color: '#6c757d', fontWeight: 500 }}>
            {comparison}
          </div>
        )}
      </CardHeader>
      
      {value !== undefined && (
        <MetricValue>
          {value}
          {unit && <MetricUnit>{unit}</MetricUnit>}
        </MetricValue>
      )}
      
      {/* Detailed breakdown like in VINCUE */}
      {details && (
        <div style={{ marginTop: '12px' }}>
          {Object.entries(details).map(([key, detail]) => (
            <DetailRow key={key}>
              <DetailLabel>{detail.label}</DetailLabel>
              <div>
                <DetailValue>{detail.value}</DetailValue>
                {detail.comparison && (
                  <DetailComparison>{detail.comparison}</DetailComparison>
                )}
              </div>
            </DetailRow>
          ))}
        </div>
      )}
      
      {comparison && trend && (
        <ComparisonText>{comparison}</ComparisonText>
      )}
      
      {children}
    </Card>
  );
};

export default DashboardCard;