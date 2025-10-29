import React from 'react';
import type { Experience } from '../types';
import Button from './Button';

interface ExperienceCardProps {
  experience: Experience;
  onViewDetails: (id: string) => void;
}

const ExperienceCard: React.FC<ExperienceCardProps> = ({ experience, onViewDetails }) => {
  return (
    <div className="bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-md transition-shadow">
      <img
        src={experience.image}
        alt={experience.title}
        className="w-full h-48 object-cover"
      />
      <div className="p-4">
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-semibold text-gray-900 text-lg leading-tight">
            {experience.title}
          </h3>
          <span className="text-sm text-gray-500">{experience.location}</span>
        </div>
        <p className="text-gray-600 text-sm mb-3 line-clamp-2">
          {experience.description}
        </p>
        <div className="flex justify-between items-center">
          <div className="text-xl font-bold text-gray-900">
            From ₹{experience.price}
          </div>
          <Button size="sm" onClick={() => onViewDetails(experience.id)}>
            View Details
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ExperienceCard;