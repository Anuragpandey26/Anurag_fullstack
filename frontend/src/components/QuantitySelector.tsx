import React from 'react';

interface QuantitySelectorProps {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
}

const QuantitySelector: React.FC<QuantitySelectorProps> = ({ value, onChange, min = 1, max }) => {
  return (
    <div className="flex items-center border border-gray-300 rounded-lg">
      <button
        onClick={() => onChange(Math.max(min, value - 1))}
        className="px-3 py-1 hover:bg-gray-100 disabled:opacity-50"
        disabled={value <= min}
      >
        -
      </button>
      <span className="px-4 py-1 border-x border-gray-300 font-medium">{value}</span>
      <button
        onClick={() => onChange(max ? Math.min(max, value + 1) : value + 1)}
        className="px-3 py-1 hover:bg-gray-100"
        disabled={max !== undefined && value >= max}
      >
        +
      </button>
    </div>
  );
};

export default QuantitySelector;