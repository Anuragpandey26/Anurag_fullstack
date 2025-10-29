import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import ExperienceCard from '../components/ExperienceCard';
import { useExperiences } from '../hooks/useExperiences';
import LoadingSpinner from '../components/LoadingSpinner';


const Home: React.FC = () => {
  const navigate = useNavigate();
  const { experiences, loading } = useExperiences();
  const [searchQuery, setSearchQuery] = useState('');

  // Filter experiences based on title, location, or description
  const filteredExperiences = useMemo(() => {
    if (!searchQuery) return experiences;

    const lowerQuery = searchQuery.toLowerCase();
    return experiences.filter(exp =>
      exp.title.toLowerCase().includes(lowerQuery) ||
      exp.location.toLowerCase().includes(lowerQuery) ||
      exp.description.toLowerCase().includes(lowerQuery)
    );
  }, [experiences, searchQuery]);

  const handleViewDetails = (id: string) => {
    navigate(`/details/${id}`);
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header onSearch={handleSearch} />
      <main className="max-w-7xl mx-auto px-4 py-8">
        {loading ? (
          <LoadingSpinner />
        ) : filteredExperiences.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No experiences found for "{searchQuery}"</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredExperiences.map((exp) => (
              <ExperienceCard key={exp.id} experience={exp} onViewDetails={handleViewDetails} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default Home;