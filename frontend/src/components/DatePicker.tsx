import React from 'react';

interface DatePickerProps {
  dates: string[];
  selected: string;
  onSelect: (date: string) => void;
}

const DatePicker: React.FC<DatePickerProps> = ({ dates, selected, onSelect }) => {
  return (
    <div className="flex flex-wrap gap-2">
      {dates.map(date => {
        const isSelected = selected === date;
        const dateObj = new Date(date);
        const day = dateObj.getDate();
        const month = dateObj.toLocaleString('default', { month: 'short' });

        return (
          <button
            key={date}
            onClick={() => onSelect(date)}
            className={`flex flex-col items-center justify-center w-16 h-16 rounded-lg font-medium transition-all ${
              isSelected
                ? 'bg-yellow-400 text-black shadow-md'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            <span className="text-xs">{month}</span>
            <span className="text-lg">{day}</span>
          </button>
        );
      })}
    </div>
  );
};

export default DatePicker;