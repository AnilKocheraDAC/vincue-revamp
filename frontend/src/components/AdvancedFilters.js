import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { 
  Filter, 
  SortAsc, 
  SortDesc, 
  X, 
  Calendar,
  DollarSign,
  Gauge,
  Tag,
  Search,
  RotateCcw
} from 'lucide-react';

const FiltersContainer = styled.div`
  background: white;
  border: 1px solid #e1e5e9;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
  margin-bottom: 24px;
`;

const FiltersHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: between;
  padding: 16px 20px;
  border-bottom: 1px solid #f8f9fa;
  background: #f8f9fa;
`;

const FiltersTitle = styled.h3`
  display: flex;
  align-items: center;
  gap: 8px;
  margin: 0;
  font-size: 16px;
  font-weight: 600;
  color: #2c3e50;
  flex: 1;
`;

const FiltersActions = styled.div`
  display: flex;
  gap: 8px;
`;

const ActionButton = styled.button`
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 8px 12px;
  background: ${props => props.primary ? '#007bff' : '#f8f9fa'};
  color: ${props => props.primary ? 'white' : '#495057'};
  border: 1px solid ${props => props.primary ? '#007bff' : '#dee2e6'};
  border-radius: 4px;
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
  
  &:hover {
    background: ${props => props.primary ? '#0056b3' : '#e9ecef'};
    transform: translateY(-1px);
  }
`;

const FiltersContent = styled.div`
  padding: 20px;
`;

const FilterGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 16px;
  margin-bottom: 20px;
`;

const FilterGroup = styled.div`
  display: flex;
  flex-direction: column;
`;

const FilterLabel = styled.label`
  font-size: 13px;
  font-weight: 500;
  color: #495057;
  margin-bottom: 6px;
  display: flex;
  align-items: center;
  gap: 6px;
`;

const FilterInput = styled.input`
  padding: 8px 12px;
  border: 1px solid #dee2e6;
  border-radius: 4px;
  font-size: 14px;
  transition: all 0.2s ease;
  
  &:focus {
    outline: none;
    border-color: #007bff;
    box-shadow: 0 0 0 2px rgba(0, 123, 255, 0.1);
  }
`;

const FilterSelect = styled.select`
  padding: 8px 12px;
  border: 1px solid #dee2e6;
  border-radius: 4px;
  font-size: 14px;
  background: white;
  cursor: pointer;
  transition: all 0.2s ease;
  
  &:focus {
    outline: none;
    border-color: #007bff;
    box-shadow: 0 0 0 2px rgba(0, 123, 255, 0.1);
  }
`;

const RangeContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`;

const RangeInput = styled(FilterInput)`
  flex: 1;
`;

const RangeSeparator = styled.span`
  color: #6c757d;
  font-weight: 500;
`;

const ActiveFilters = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  padding-top: 16px;
  border-top: 1px solid #f8f9fa;
  margin-top: 16px;
`;

const FilterChip = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  background: #e3f2fd;
  color: #1976d2;
  padding: 4px 8px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 500;
`;

const ChipRemove = styled.button`
  background: none;
  border: none;
  color: #1976d2;
  cursor: pointer;
  padding: 0;
  display: flex;
  align-items: center;
  
  &:hover {
    color: #0d47a1;
  }
`;

const SortContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 16px 20px;
  background: #f8f9fa;
  border-top: 1px solid #e1e5e9;
`;

const SortGroup = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`;

const SortButton = styled.button`
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 6px 10px;
  background: ${props => props.active ? '#007bff' : 'white'};
  color: ${props => props.active ? 'white' : '#495057'};
  border: 1px solid ${props => props.active ? '#007bff' : '#dee2e6'};
  border-radius: 4px;
  font-size: 12px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
  
  &:hover {
    background: ${props => props.active ? '#0056b3' : '#f8f9fa'};
  }
`;

const AdvancedFilters = ({ onFiltersChange, initialFilters = {} }) => {
  const [filters, setFilters] = useState({
    make: '',
    model: '',
    yearMin: '',
    yearMax: '',
    priceMin: '',
    priceMax: '',
    mileageMin: '',
    mileageMax: '',
    status: '',
    daysOnLotMin: '',
    daysOnLotMax: '',
    color: '',
    trim: '',
    ...initialFilters
  });

  const [sortBy, setSortBy] = useState('year');
  const [sortOrder, setSortOrder] = useState('desc');
  const [isExpanded, setIsExpanded] = useState(false);

  // Available options (in real app, these would come from API)
  const statusOptions = [
    { value: '', label: 'All Statuses' },
    { value: 'available', label: 'Available' },
    { value: 'sold', label: 'Sold' },
    { value: 'pending', label: 'Pending' },
    { value: 'reserved', label: 'Reserved' }
  ];

  const sortOptions = [
    { value: 'year', label: 'Year' },
    { value: 'price', label: 'Price' },
    { value: 'mileage', label: 'Mileage' },
    { value: 'daysOnLot', label: 'Days on Lot' },
    { value: 'make', label: 'Make' },
    { value: 'model', label: 'Model' }
  ];

  // Update filters
  const updateFilter = (key, value) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    onFiltersChange?.({
      filters: newFilters,
      sortBy,
      sortOrder
    });
  };

  // Update sorting
  const updateSort = (field) => {
    const newOrder = sortBy === field && sortOrder === 'asc' ? 'desc' : 'asc';
    setSortBy(field);
    setSortOrder(newOrder);
    onFiltersChange?.({
      filters,
      sortBy: field,
      sortOrder: newOrder
    });
  };

  // Clear all filters
  const clearFilters = () => {
    const clearedFilters = Object.keys(filters).reduce((acc, key) => {
      acc[key] = '';
      return acc;
    }, {});
    setFilters(clearedFilters);
    setSortBy('year');
    setSortOrder('desc');
    onFiltersChange?.({
      filters: clearedFilters,
      sortBy: 'year',
      sortOrder: 'desc'
    });
  };

  // Remove individual filter
  const removeFilter = (key) => {
    updateFilter(key, '');
  };

  // Get active filters for display
  const getActiveFilters = () => {
    return Object.entries(filters)
      .filter(([key, value]) => value !== '' && value != null)
      .map(([key, value]) => ({
        key,
        value,
        label: `${key.replace(/([A-Z])/g, ' $1').replace(/Min|Max/g, '')}: ${value}`
      }));
  };

  return (
    <FiltersContainer>
      <FiltersHeader>
        <FiltersTitle>
          <Filter size={16} />
          Advanced Filters & Sorting
        </FiltersTitle>
        <FiltersActions>
          <ActionButton onClick={() => setIsExpanded(!isExpanded)}>
            {isExpanded ? 'Collapse' : 'Expand'} Filters
          </ActionButton>
          <ActionButton onClick={clearFilters}>
            <RotateCcw size={14} />
            Clear All
          </ActionButton>
        </FiltersActions>
      </FiltersHeader>

      {isExpanded && (
        <FiltersContent>
          <FilterGrid>
            {/* Make & Model */}
            <FilterGroup>
              <FilterLabel>
                <Tag size={14} />
                Make
              </FilterLabel>
              <FilterInput
                type="text"
                placeholder="e.g., Toyota, Honda"
                value={filters.make}
                onChange={(e) => updateFilter('make', e.target.value)}
              />
            </FilterGroup>

            <FilterGroup>
              <FilterLabel>
                <Tag size={14} />
                Model
              </FilterLabel>
              <FilterInput
                type="text"
                placeholder="e.g., Camry, Accord"
                value={filters.model}
                onChange={(e) => updateFilter('model', e.target.value)}
              />
            </FilterGroup>

            {/* Year Range */}
            <FilterGroup>
              <FilterLabel>
                <Calendar size={14} />
                Year Range
              </FilterLabel>
              <RangeContainer>
                <RangeInput
                  type="number"
                  placeholder="Min"
                  value={filters.yearMin}
                  onChange={(e) => updateFilter('yearMin', e.target.value)}
                />
                <RangeSeparator>to</RangeSeparator>
                <RangeInput
                  type="number"
                  placeholder="Max"
                  value={filters.yearMax}
                  onChange={(e) => updateFilter('yearMax', e.target.value)}
                />
              </RangeContainer>
            </FilterGroup>

            {/* Price Range */}
            <FilterGroup>
              <FilterLabel>
                <DollarSign size={14} />
                Price Range
              </FilterLabel>
              <RangeContainer>
                <RangeInput
                  type="number"
                  placeholder="Min $"
                  value={filters.priceMin}
                  onChange={(e) => updateFilter('priceMin', e.target.value)}
                />
                <RangeSeparator>to</RangeSeparator>
                <RangeInput
                  type="number"
                  placeholder="Max $"
                  value={filters.priceMax}
                  onChange={(e) => updateFilter('priceMax', e.target.value)}
                />
              </RangeContainer>
            </FilterGroup>

            {/* Mileage Range */}
            <FilterGroup>
              <FilterLabel>
                <Gauge size={14} />
                Mileage Range
              </FilterLabel>
              <RangeContainer>
                <RangeInput
                  type="number"
                  placeholder="Min miles"
                  value={filters.mileageMin}
                  onChange={(e) => updateFilter('mileageMin', e.target.value)}
                />
                <RangeSeparator>to</RangeSeparator>
                <RangeInput
                  type="number"
                  placeholder="Max miles"
                  value={filters.mileageMax}
                  onChange={(e) => updateFilter('mileageMax', e.target.value)}
                />
              </RangeContainer>
            </FilterGroup>

            {/* Status */}
            <FilterGroup>
              <FilterLabel>Status</FilterLabel>
              <FilterSelect
                value={filters.status}
                onChange={(e) => updateFilter('status', e.target.value)}
              >
                {statusOptions.map(option => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </FilterSelect>
            </FilterGroup>

            {/* Color */}
            <FilterGroup>
              <FilterLabel>Color</FilterLabel>
              <FilterInput
                type="text"
                placeholder="e.g., Black, White"
                value={filters.color}
                onChange={(e) => updateFilter('color', e.target.value)}
              />
            </FilterGroup>

            {/* Trim */}
            <FilterGroup>
              <FilterLabel>Trim</FilterLabel>
              <FilterInput
                type="text"
                placeholder="e.g., LX, EX, Sport"
                value={filters.trim}
                onChange={(e) => updateFilter('trim', e.target.value)}
              />
            </FilterGroup>
          </FilterGrid>

          {/* Active Filters */}
          {getActiveFilters().length > 0 && (
            <ActiveFilters>
              {getActiveFilters().map(filter => (
                <FilterChip key={filter.key}>
                  {filter.label}
                  <ChipRemove onClick={() => removeFilter(filter.key)}>
                    <X size={12} />
                  </ChipRemove>
                </FilterChip>
              ))}
            </ActiveFilters>
          )}
        </FiltersContent>
      )}

      {/* Sorting Controls */}
      <SortContainer>
        <SortGroup>
          <strong>Sort by:</strong>
          {sortOptions.map(option => (
            <SortButton
              key={option.value}
              active={sortBy === option.value}
              onClick={() => updateSort(option.value)}
            >
              {option.label}
              {sortBy === option.value && (
                sortOrder === 'asc' ? <SortAsc size={12} /> : <SortDesc size={12} />
              )}
            </SortButton>
          ))}
        </SortGroup>
      </SortContainer>
    </FiltersContainer>
  );
};

export default AdvancedFilters;

