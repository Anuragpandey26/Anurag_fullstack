import React from 'react';
import type { Experience } from '../types';

interface BookingSummaryCardProps {
  experience: Experience;
  date: string;
  time: string;
  quantity: number;
}

const BookingSummaryCard: React.FC<BookingSummaryCardProps> = ({
  experience,
  date,
  time,
  quantity
}) => {
  return (
    <div className="bg-gray-50 p-4 rounded-lg space-y-3">
      <h3 className="font-medium text-base">{experience.title}</h3>
      <div className="space-y-1 text-sm text-gray-600">
        <div className="flex justify-between">
          <span>Date</span>
          <span>{new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
        </div>
        <div className="flex justify-between">
          <span>Time</span>
          <span>{time}</span>
        </div>
        <div className="flex justify-between">
          <span>Quantity</span>
          <span>{quantity}</span>
        </div>
      </div>
    </div>
  );
};

export default BookingSummaryCard;