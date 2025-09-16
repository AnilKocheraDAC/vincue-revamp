import React from 'react';
import styled from 'styled-components';
import { formatDistanceToNow } from 'date-fns';
import { MessageCircle, DollarSign, CheckCircle, User } from 'lucide-react';

const FeedContainer = styled.div`
  background: white;
  border: 1px solid #e1e5e9;
  border-radius: 8px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  overflow: hidden;
  height: 100%;
  display: flex;
  flex-direction: column;
`;

const FeedHeader = styled.div`
  background: #343a40;
  color: white;
  padding: 16px 24px;
  font-weight: 600;
  font-size: 14px;
`;

const FeedContent = styled.div`
  flex: 1;
  overflow-y: auto;
  padding: 16px 0;
  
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
  padding: 12px 24px;
  transition: background-color 0.2s ease;

  &:hover {
    background: #f8f9fa;
  }
`;

const ActivityAvatar = styled.div`
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: ${props => {
    switch (props.type) {
      case 'comment': return '#17a2b8';
      case 'price_change': return '#dc3545';
      case 'logged_in': return '#28a745';
      case 'inventory': return '#007bff';
      default: return '#6c757d';
    }
  }};
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  flex-shrink: 0;
  font-size: 10px;
  font-weight: 600;
`;

const ActivityContent = styled.div`
  flex: 1;
  min-width: 0;
`;

const ActivityText = styled.div`
  font-size: 13px;
  color: #212529;
  line-height: 1.4;
  margin-bottom: 4px;
`;

const UserName = styled.span`
  font-weight: 600;
  color: #212529;
`;

const ActivityTarget = styled.span`
  font-weight: 500;
  color: #495057;
`;

const ActivityTime = styled.div`
  font-size: 11px;
  color: #6c757d;
`;

const ActivityFeed = ({ activities = [] }) => {
  const getUserInitials = (name) => {
    if (!name) return 'U';
    const parts = name.split(' ');
    if (parts.length >= 2) {
      return (parts[0][0] + parts[1][0]).toUpperCase();
    }
    return name[0].toUpperCase();
  };

  const getActivityType = (activity) => {
    if (activity.action?.includes('commented')) return 'comment';
    if (activity.action?.includes('changed price')) return 'price_change';
    if (activity.action?.includes('logged in')) return 'logged_in';
    if (activity.action?.includes('added')) return 'inventory';
    return 'default';
  };

  const formatActivityTime = (timestamp) => {
    try {
      const date = new Date(timestamp);
      const now = new Date();
      const diffMs = now - date;
      const diffMins = Math.floor(diffMs / 60000);
      const diffHours = Math.floor(diffMs / 3600000);
      const diffDays = Math.floor(diffMs / 86400000);
      
      // Debug logging
      console.log('Timestamp:', timestamp, 'Parsed date:', date, 'Now:', now, 'Diff minutes:', diffMins);
      
      if (diffMins < 1) return 'Just now';
      if (diffMins < 60) return `${diffMins}m ago`;
      if (diffHours < 24) return `${diffHours}h ago`;
      if (diffDays < 7) return `${diffDays}d ago`;
      return formatDistanceToNow(date, { addSuffix: true });
    } catch (error) {
      console.log('Time formatting error:', error, 'for timestamp:', timestamp);
      return 'Recently';
    }
  };

  // Add more realistic dummy data to match VINCUE
  const defaultActivities = [
    {
      id: 1,
      user: 'Bugha Donakan',
      action: 'commented on appraisal',
      target: '2023 RR with 155 miles',
      timestamp: new Date(Date.now() - 1000 * 60 * 2), // 2 minutes ago
      type: 'comment'
    },
    {
      id: 2,
      user: 'Kim Warner',
      action: 'commented on appraisal',
      target: '2023 Tundra with 390 miles',
      timestamp: new Date(Date.now() - 1000 * 60 * 2), // 2 days ago
      type: 'comment'
    },
    {
      id: 3,
      user: 'Bugha Donakan',
      action: 'commented on appraisal',
      target: '2026 RS with 21% miles',
      timestamp: new Date(Date.now() - 1000 * 60 * 2), // 2 days ago
      type: 'comment'
    },
    {
      id: 4,
      user: 'Someone',
      action: 'changed price for',
      target: '#07051 from $360000.00 to $340000',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 3), // 3 days ago
      type: 'price_change'
    },
    {
      id: 5,
      user: 'Anil Kochera',
      action: 'logged in',
      target: '',
      timestamp: new Date(Date.now() - 1000 * 60 * 25), // 25m ago
      type: 'logged_in'
    },
    {
      id: 6,
      user: 'Chris Sopp',
      action: 'added 127 photo(s) to inventory stock',
      target: '#24/034 a 2021 905 with 60k miles',
      timestamp: new Date(Date.now() - 1000 * 60 * 10), // 10m ago
      type: 'inventory'
    }
  ];

  const displayActivities = activities.length > 0 ? activities : defaultActivities;

  return (
    <FeedContainer>
      <FeedHeader>Realtime Activity</FeedHeader>
      <FeedContent>
        {displayActivities.map((activity) => (
          <ActivityItem key={activity.id}>
            <ActivityAvatar type={getActivityType(activity)}>
              {getUserInitials(activity.user)}
            </ActivityAvatar>
            <ActivityContent>
              <ActivityText>
                <UserName>{activity.user}</UserName>{' '}
                {activity.action}{' '}
                {activity.target && <ActivityTarget>{activity.target}</ActivityTarget>}
              </ActivityText>
                        <ActivityTime>
            {activity.minutesAgo !== undefined ? 
              (activity.minutesAgo < 1 ? 'Just now' : 
               activity.minutesAgo < 60 ? `${activity.minutesAgo}m ago` : 
               `${Math.floor(activity.minutesAgo / 60)}h ago`) :
              formatActivityTime(activity.timestamp)
            }
          </ActivityTime>
            </ActivityContent>
          </ActivityItem>
        ))}
      </FeedContent>
    </FeedContainer>
  );
};

export default ActivityFeed;