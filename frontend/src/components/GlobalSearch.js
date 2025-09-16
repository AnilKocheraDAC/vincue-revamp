import React, { useState, useEffect, useRef } from 'react';
import styled from 'styled-components';
import { useNavigate } from 'react-router-dom';
import { useQuery } from 'react-query';
import { Search, Car, User, Activity, FileText, X } from 'lucide-react';
import api from '../services/api';

// Search container
const SearchContainer = styled.div`
  position: relative;
  width: 100%;
  max-width: 500px;
`;

const SearchInput = styled.input`
  width: 100%;
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.2);
  color: white;
  padding: 12px 16px 12px 44px;
  border-radius: 6px;
  font-size: 14px;
  transition: all 0.2s ease;
  
  &::placeholder {
    color: rgba(255, 255, 255, 0.6);
  }
  
  &:focus {
    outline: none;
    background: rgba(255, 255, 255, 0.15);
    border-color: rgba(255, 255, 255, 0.4);
    box-shadow: 0 0 0 2px rgba(255, 255, 255, 0.1);
  }
`;

const SearchIcon = styled(Search)`
  position: absolute;
  left: 14px;
  top: 50%;
  transform: translateY(-50%);
  width: 18px;
  height: 18px;
  color: rgba(255, 255, 255, 0.6);
  pointer-events: none;
`;

const ClearButton = styled.button`
  position: absolute;
  right: 12px;
  top: 50%;
  transform: translateY(-50%);
  background: none;
  border: none;
  color: rgba(255, 255, 255, 0.6);
  cursor: pointer;
  padding: 4px;
  border-radius: 4px;
  transition: all 0.2s ease;
  
  &:hover {
    background: rgba(255, 255, 255, 0.1);
    color: white;
  }
`;

// Search results dropdown
const SearchResults = styled.div`
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  background: white;
  border-radius: 8px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.15);
  border: 1px solid #e1e5e9;
  margin-top: 8px;
  max-height: 400px;
  overflow-y: auto;
  z-index: 1000;
  
  /* Custom scrollbar */
  &::-webkit-scrollbar {
    width: 6px;
  }
  
  &::-webkit-scrollbar-track {
    background: #f8f9fa;
  }
  
  &::-webkit-scrollbar-thumb {
    background: #dee2e6;
    border-radius: 3px;
  }
`;

const SearchSection = styled.div`
  &:not(:last-child) {
    border-bottom: 1px solid #f8f9fa;
  }
`;

const SectionHeader = styled.div`
  padding: 12px 16px 8px;
  font-size: 12px;
  font-weight: 600;
  color: #6c757d;
  text-transform: uppercase;
  background: #f8f9fa;
  display: flex;
  align-items: center;
  gap: 8px;
`;

const SearchItem = styled.div`
  padding: 12px 16px;
  cursor: pointer;
  transition: all 0.2s ease;
  border-left: 3px solid transparent;
  
  &:hover {
    background: #f8f9fa;
    border-left-color: #007bff;
  }
`;

const ItemTitle = styled.div`
  font-weight: 500;
  color: #2c3e50;
  margin-bottom: 4px;
`;

const ItemDescription = styled.div`
  font-size: 13px;
  color: #6c757d;
`;

const ItemMeta = styled.div`
  font-size: 12px;
  color: #adb5bd;
  margin-top: 4px;
`;

const NoResults = styled.div`
  padding: 24px 16px;
  text-align: center;
  color: #6c757d;
  font-style: italic;
`;

const SearchStats = styled.div`
  padding: 8px 16px;
  background: #f8f9fa;
  border-top: 1px solid #e1e5e9;
  font-size: 12px;
  color: #6c757d;
  text-align: center;
`;

const GlobalSearch = () => {
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const navigate = useNavigate();
  const searchRef = useRef(null);
  const resultsRef = useRef(null);

  // Search API call
  const { data: searchResults, isLoading } = useQuery(
    ['search', query],
    async () => {
      if (query.length < 2) return null;
      const response = await api.get(`/search?q=${encodeURIComponent(query)}`);
      return response.data;
    },
    {
      enabled: query.length >= 2,
      staleTime: 5000,
    }
  );

  // Handle input changes
  const handleInputChange = (e) => {
    const value = e.target.value;
    setQuery(value);
    setIsOpen(value.length >= 2);
    setSelectedIndex(-1);
  };

  // Handle clear
  const handleClear = () => {
    setQuery('');
    setIsOpen(false);
    setSelectedIndex(-1);
  };

  // Handle item click
  const handleItemClick = (item) => {
    setIsOpen(false);
    setQuery('');
    
    switch (item.type) {
      case 'vehicle':
        navigate(`/inventory/${item.id}`);
        break;
      case 'user':
        navigate(`/users/${item.id}`);
        break;
      case 'activity':
        navigate('/dashboard#activity');
        break;
      default:
        navigate('/dashboard');
    }
  };

  // Handle keyboard navigation
  const handleKeyDown = (e) => {
    if (!isOpen || !searchResults) return;

    const allItems = [
      ...(searchResults.vehicles || []),
      ...(searchResults.users || []),
      ...(searchResults.activities || [])
    ];

    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        setSelectedIndex(prev => 
          prev < allItems.length - 1 ? prev + 1 : prev
        );
        break;
      case 'ArrowUp':
        e.preventDefault();
        setSelectedIndex(prev => prev > 0 ? prev - 1 : -1);
        break;
      case 'Enter':
        e.preventDefault();
        if (selectedIndex >= 0 && allItems[selectedIndex]) {
          handleItemClick(allItems[selectedIndex]);
        }
        break;
      case 'Escape':
        setIsOpen(false);
        setSelectedIndex(-1);
        break;
    }
  };

  // Close search when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setIsOpen(false);
        setSelectedIndex(-1);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <SearchContainer ref={searchRef}>
      <SearchIcon />
      <SearchInput
        type="text"
        placeholder="Search vehicles, users, activities..."
        value={query}
        onChange={handleInputChange}
        onKeyDown={handleKeyDown}
        onFocus={() => query.length >= 2 && setIsOpen(true)}
      />
      {query && (
        <ClearButton onClick={handleClear}>
          <X size={16} />
        </ClearButton>
      )}

      {isOpen && (
        <SearchResults ref={resultsRef}>
          {isLoading ? (
            <NoResults>Searching...</NoResults>
          ) : searchResults ? (
            <>
              {/* Vehicles Section */}
              {searchResults.vehicles?.length > 0 && (
                <SearchSection>
                  <SectionHeader>
                    <Car size={14} />
                    Vehicles ({searchResults.vehicles.length})
                  </SectionHeader>
                  {searchResults.vehicles.map((vehicle, index) => (
                    <SearchItem 
                      key={`vehicle-${vehicle.id}`}
                      onClick={() => handleItemClick({ ...vehicle, type: 'vehicle' })}
                    >
                      <ItemTitle>
                        {vehicle.year} {vehicle.make} {vehicle.model}
                      </ItemTitle>
                      <ItemDescription>
                        {vehicle.trim} • {vehicle.color} • {vehicle.mileage?.toLocaleString()} miles
                      </ItemDescription>
                      <ItemMeta>
                        VIN: {vehicle.vin} • ${vehicle.price?.toLocaleString()} • {vehicle.status}
                      </ItemMeta>
                    </SearchItem>
                  ))}
                </SearchSection>
              )}

              {/* Users Section */}
              {searchResults.users?.length > 0 && (
                <SearchSection>
                  <SectionHeader>
                    <User size={14} />
                    Users ({searchResults.users.length})
                  </SectionHeader>
                  {searchResults.users.map((user, index) => (
                    <SearchItem 
                      key={`user-${user.id}`}
                      onClick={() => handleItemClick({ ...user, type: 'user' })}
                    >
                      <ItemTitle>
                        {user.firstName} {user.lastName}
                      </ItemTitle>
                      <ItemDescription>
                        {user.role} • {user.email}
                      </ItemDescription>
                      <ItemMeta>
                        {user.isActive ? 'Active' : 'Inactive'} • Last login: {user.lastLoginAt || 'Never'}
                      </ItemMeta>
                    </SearchItem>
                  ))}
                </SearchSection>
              )}

              {/* Activities Section */}
              {searchResults.activities?.length > 0 && (
                <SearchSection>
                  <SectionHeader>
                    <Activity size={14} />
                    Recent Activity ({searchResults.activities.length})
                  </SectionHeader>
                  {searchResults.activities.map((activity, index) => (
                    <SearchItem 
                      key={`activity-${activity.id}`}
                      onClick={() => handleItemClick({ ...activity, type: 'activity' })}
                    >
                      <ItemTitle>
                        {activity.user} {activity.action}
                      </ItemTitle>
                      <ItemDescription>
                        {activity.target}
                      </ItemDescription>
                      <ItemMeta>
                        {activity.type} • {new Date(activity.timestamp).toLocaleString()}
                      </ItemMeta>
                    </SearchItem>
                  ))}
                </SearchSection>
              )}

              {/* Search Stats */}
              <SearchStats>
                Found {(searchResults.vehicles?.length || 0) + (searchResults.users?.length || 0) + (searchResults.activities?.length || 0)} results for "{query}"
              </SearchStats>
            </>
          ) : query.length >= 2 ? (
            <NoResults>No results found for "{query}"</NoResults>
          ) : null}
        </SearchResults>
      )}
    </SearchContainer>
  );
};

export default GlobalSearch;

