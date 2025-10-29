import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Button from '../components/Button';

const Result: React.FC = () => {
  const location = useLocation() as any;
  const navigate = useNavigate();
  const { booking, success } = location.state || {};

  if (!success || !booking) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Booking Failed</h1>
          <Button onClick={() => navigate('/')}>Try Again</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="max-w-md mx-auto px-4 py-12 text-center">
        <div className="bg-white rounded-xl shadow-lg p-8">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Booking Confirmed</h1>
          <p className="text-gray-600 mb-2">Ref ID: HUF556&SO</p>
          <Button
            onClick={() => navigate('/')}
            variant="ghost"
            className="w-full mt-8"
            size="lg"
          >
            Back to Home
          </Button>
        </div>
      </main>
    </div>
  );
};

export default Result;