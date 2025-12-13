import React from 'react';

const FilterBar = ({ filters, onFilterChange, onSearch, searchPlaceholder = 'Search...', className = '' }) => {
  return (
    <div className={`flex flex-wrap gap-2 mb-4 ${className}`}>
      {filters.map((filter, index) => (
        <div key={index} className="form-control">
          {filter.type === 'select' ? (
            <select 
              className="select select-bordered select-sm" 
              value={filter.value || ''} 
              onChange={(e) => onFilterChange(filter.name, e.target.value)}
            >
              <option value="">{filter.placeholder}</option>
              {filter.options.map((option, optIndex) => (
                <option key={optIndex} value={option.value || option.id}>
                  {option.label || option.name}
                </option>
              ))}
            </select>
          ) : filter.type === 'multiselect' ? (
            <select 
              className="select select-bordered select-sm" 
              multiple
              value={filter.value || []} 
              onChange={(e) => {
                const selectedOptions = Array.from(e.target.selectedOptions, option => option.value);
                onFilterChange(filter.name, selectedOptions);
              }}
            >
              {filter.options.map((option, optIndex) => (
                <option key={optIndex} value={option.value || option.id}>
                  {option.label || option.name}
                </option>
              ))}
            </select>
          ) : filter.type === 'date' ? (
            <input 
              type="date" 
              className="input input-bordered input-sm" 
              value={filter.value || ''} 
              onChange={(e) => onFilterChange(filter.name, e.target.value)}
            />
          ) : null}
        </div>
      ))}
      {onSearch && (
        <div className="form-control flex-grow max-w-xs">
          <input 
            type="text" 
            placeholder={searchPlaceholder} 
            className="input input-bordered input-sm" 
            onChange={(e) => onSearch(e.target.value)}
          />
        </div>
      )}
    </div>
  );
};

export default FilterBar;