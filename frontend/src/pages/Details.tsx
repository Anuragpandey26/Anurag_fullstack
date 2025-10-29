import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import { experiences } from '../data/dummyExperiences';
import type { Experience } from '../types';
import DatePicker from '../components/DatePicker';
import TimeSlot from '../components/TimeSlot';
import QuantitySelector from '../components/QuantitySelector';
import PriceSummary from '../components/PriceSummary';
import Button from '../components/Button';
import LoadingSpinner from '../components/LoadingSpinner';

const Details: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [experience, setExperience] = useState<Experience | null>(null);
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [selectedTime, setSelectedTime] = useState<string>('');
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    const exp = experiences.find(e => e.id === id);
    if (exp) {
      setExperience(exp);
      if (exp.availableDates.length > 0) {
        setSelectedDate(exp.availableDates[0]);
      }
    }
  }, [id]);

  const handleConfirm = () => {
    if (selectedDate && selectedTime && experience) {
      navigate('/checkout', {
     state: { experience, date: selectedDate, time: selectedTime, quantity }
       });
    }
  };

  if (!experience) return <LoadingSpinner />;

  const slots = experience.slots[selectedDate] || [];
  const subtotal = experience.price * quantity;
  const taxes = Math.round(subtotal * 0.06);
  const total = subtotal + taxes;

  return (
    <div className="min-h-screen bg-gray-50">
      <Header currentPage="Details" onBack={() => navigate('/')} />
      <main className="max-w-4xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="rounded-xl overflow-hidden shadow-sm">
            <img src={experience.image} alt={experience.title} className="w-full h-96 object-cover" />
          </div>

          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">{experience.title}</h1>
              <p className="text-gray-500">{experience.location}</p>
            </div>

            <div className="bg-gray-50 p-4 rounded-lg space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Starts at</span>
                <span className="text-2xl font-bold">₹{experience.price}</span>
              </div>
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium">Quantity</label>
                <QuantitySelector value={quantity} onChange={setQuantity} />
              </div>
              <PriceSummary subtotal={subtotal} taxes={taxes} total={total} />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Choose date</label>
              <DatePicker dates={experience.availableDates} selected={selectedDate} onSelect={setSelectedDate} />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Choose time</label>
              <div className="flex flex-wrap gap-2">
                {slots.map(slot => (
                  <TimeSlot
                    key={slot.time}
                    time={slot.time}
                    available={slot.available}
                   
                    selected={selectedTime === slot.time}
                    onSelect={() => setSelectedTime(slot.time)}
                  />
                ))}
              </div>
              <p className="text-xs text-gray-500 mt-1">All times are in IST (GMT +5:30)</p>
            </div>

            <div className="bg-gray-50 p-3 rounded-lg">
              <p className="text-sm text-gray-600">
                {experience.description} Scenic routes, trained guides, and safety briefing. Minimum age 10.
              </p>
            </div>

            <Button
              onClick={handleConfirm}
              disabled={!selectedDate || !selectedTime}
              className="w-full"
              size="lg"
            >
              Confirm
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Details;