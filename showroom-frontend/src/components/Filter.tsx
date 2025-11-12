import React from 'react';
import '../styles/Filter.css';

type FilterProps = {
  value?: string;
  onChange?: (value: string) => void;
};

const Filter: React.FC<FilterProps> = ({ value = '', onChange }) => {
  return (
    <div className="filter" style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
      <label style={{ fontSize: 14 }}>Category:</label>
      <select value={value} onChange={(e) => onChange?.(e.target.value)}>
        <option value="">All</option>
        <option value="sedan">Sedan</option>
        <option value="suv">SUV</option>
        <option value="electric">Electric</option>
      </select>
    </div>
  );
};

export default Filter;
