import React from 'react';
import { useTheme } from '../context/ThemeContext';

const Table = ({ 
  columns, 
  data, 
  loading = false, 
  emptyMessage = 'No data available',
  className = '',
  onRowClick,
  ...props 
}) => {
  const { tableDensity } = useTheme();
  
  const getRowClass = () => {
    switch (tableDensity) {
      case 'compact':
        return 'py-1';
      case 'comfortable':
        return 'py-3';
      default:
        return 'py-2';
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="loading loading-spinner loading-lg"></div>
      </div>
    );
  }

  return (
    <div className={`overflow-x-auto ${className}`} {...props}>
      <table className="table table-zebra table-compact w-full">
        <thead>
          <tr>
            {columns.map((column, index) => (
              <th key={index} className={column.className || ''}>
                {column.title}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.length > 0 ? (
            data.map((row, rowIndex) => (
              <tr 
                key={rowIndex} 
                className={`${getRowClass()} ${onRowClick ? 'cursor-pointer hover:bg-base-200' : ''}`}
                onClick={() => onRowClick && onRowClick(row)}
              >
                {columns.map((column, colIndex) => (
                  <td key={colIndex} className={column.className || ''}>
                    {column.render ? column.render(row[column.dataIndex], row) : row[column.dataIndex]}
                  </td>
                ))}
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={columns.length} className="text-center py-8">
                {emptyMessage}
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default Table;