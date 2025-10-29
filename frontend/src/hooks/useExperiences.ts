import { useState, useEffect } from 'react';
import type { Experience } from '../types';
import { experiences as dummyData } from '../data/dummyExperiences';

export const useExperiences = () => {
  const [experiences, setExperiences] = useState<Experience[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setExperiences(dummyData);
      setLoading(false);
    }, 500);
  }, []);

  return { experiences, loading };
};