import React from 'react';

interface PriceSummaryProps {
  subtotal: number;
  taxes: number;
  total: number;
  discount?: number;
}

const PriceSummary: React.FC<PriceSummaryProps> = ({ subtotal, taxes, total, discount }) => {
  return (
    <div className="space-y-2 text-sm">
      <div className="flex justify-between">
        <span>Subtotal</span>
        <span>₹{subtotal}</span>
      </div>
      <div className="flex justify-between">
        <span>Taxes</span>
        <span>₹{taxes}</span>
      </div>
      {discount && (
        <div className="flex justify-between text-green-600">
          <span>Discount</span>
          <span>-₹{discount}</span>
        </div>
      )}
      <div className="flex justify-between font-bold text-base pt-2 border-t border-gray-200">
        <span>Total</span>
        <span>₹{total}</span>
      </div>
    </div>
  );
};

export default PriceSummary;