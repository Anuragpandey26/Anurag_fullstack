import React from 'react';

interface TimeSlotProps {
  time: string;
  available: number;
  selected: boolean;
  onSelect: () => void;
}

const TimeSlot: React.FC<TimeSlotProps> = ({ time, available, selected, onSelect }) => {
  const isSoldOut = available === 0;
  const label = isSoldOut ? 'Sold out' : `${available} left`;

  return (
    <button
      onClick={onSelect}
      disabled={isSoldOut}
      className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
        selected
          ? 'bg-yellow-400 text-black shadow-sm'
          : isSoldOut
          ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
      }`}
    >
      {time} <span className="ml-1">({label})</span>
    </button>
  );
};

export default TimeSlot;