import React from 'react';

interface PromoCodeInputProps {
  value: string;
  onChange: (value: string) => void;
  onApply: () => void;
  applied: boolean;
}

const PromoCodeInput: React.FC<PromoCodeInputProps> = ({
  value,
  onChange,
  onApply,
  applied,
}) => {
  return (
    <div className="flex gap-2">
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Enter promo code"
        className={`flex-1 px-3 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400 ${
          applied ? 'border-green-500' : 'border-gray-300'
        }`}
        disabled={applied}
      />
      <button
        type="button"
        onClick={onApply}
        disabled={applied || !value.trim()}
        className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
          applied
            ? 'bg-green-500 text-white cursor-default'
            : 'bg-yellow-400 text-black hover:bg-yellow-300'
        }`}
      >
        {applied ? 'Applied' : 'Apply'}
      </button>
    </div>
  );
};

export default PromoCodeInput;