// src/pages/Checkout.tsx
import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import type { Experience } from '../types';
import BookingSummaryCard from '../components/BookingSummaryCard';
import PromoCodeInput from '../components/PromoCodeInput';
import PriceSummary from '../components/PriceSummary';
import Button from '../components/Button';
import { validateEmail, validateFullName } from '../utils/validation';

interface CheckoutState {
  experience: Experience;
  date: string;
  time: string;
  quantity: number;
}

interface Errors {
  fullName: string;
  email: string;
  promoCode: string;
}

const Checkout: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const state = location.state as CheckoutState | null;
  const { experience, date, time, quantity } = state || {};

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    promoCode: '',
  });
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [promoApplied, setPromoApplied] = useState(false);
  const [errors, setErrors] = useState<Errors>({
    fullName: '',
    email: '',
    promoCode: '',
  });
  useEffect(() => {
    const newErrors: Errors = { fullName: '', email: '', promoCode: '' };

    if (formData.fullName) {
      if (!validateFullName(formData.fullName)) {
        newErrors.fullName = 'Enter a valid full name (e.g. John Doe)';
      }
    }

    if (formData.email) {
      if (!validateEmail(formData.email)) {
        newErrors.email = 'Enter a valid email address';
      }
    }

    setErrors(newErrors);
  }, [formData.fullName, formData.email]);
  const validPromoCodes = [
    'WELCOME10',
    'ABCDE10',
    'KARNATKA10',
    'UP10',
    'GOA10',
    'TOUR10',
    'ANURAG10',
  ];

  const handleApplyPromo = () => {
    const code = formData.promoCode.trim().toUpperCase();
    if (validPromoCodes.includes(code)) {
      setPromoApplied(true);
      setErrors((p) => ({ ...p, promoCode: '' }));
    } else {
      setErrors((p) => ({ ...p, promoCode: 'Invalid promo code' }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

  
    const finalErrors: Errors = { fullName: '', email: '', promoCode: '' };
    if (!validateFullName(formData.fullName)) {
      finalErrors.fullName = 'Enter a valid full name (e.g. John Doe)';
    }
    if (!validateEmail(formData.email)) {
      finalErrors.email = 'Enter a valid email address';
    }
    setErrors(finalErrors);

    if (!agreeTerms || finalErrors.fullName || finalErrors.email) return;

    const subtotal = experience!.price * quantity!;
    const taxes = Math.round(subtotal * 0.06);
    const totalBeforeDiscount = subtotal + taxes;
    const discount = promoApplied ? Math.round(totalBeforeDiscount * 0.1) : 0;
    const total = totalBeforeDiscount - discount;

    navigate('/result', {
      state: {
        booking: {
          ...formData,
          experienceId: experience!.id,
          date,
          time,
          quantity,
          subtotal,
          taxes,
          total,
        },
        success: true,
      },
    });
  };

 
  if (!experience || !date || !time || !quantity) {
    return <div className="p-8 text-center">Invalid booking data</div>;
  }

  const subtotal = experience.price * quantity;
  const taxes = Math.round(subtotal * 0.06);
  const totalBeforeDiscount = subtotal + taxes;
  const discount = promoApplied ? Math.round(totalBeforeDiscount * 0.1) : 0;
  const total = totalBeforeDiscount - discount;

  const canPay =
    agreeTerms && !errors.fullName && !errors.email && formData.fullName && formData.email;

  return (
    <div className="min-h-screen bg-gray-50">
      <Header currentPage="Checkout" onBack={() => navigate(`/details/${experience.id}`)} />
      <main className="max-w-4xl mx-auto px-4 py-8">
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h1 className="text-2xl font-bold mb-6">Checkout</h1>

          <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* ---------- LEFT SIDE ---------- */}
            <div className="space-y-4">
              {/* Full name */}
              <div>
                <label className="block text-sm font-medium mb-1">Full name</label>
                <input
                  type="text"
                  value={formData.fullName}
                  onChange={(e) =>
                    setFormData({ ...formData, fullName: e.target.value })
                  }
                  className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400 ${
                    errors.fullName ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="John Doe"
                />
                {errors.fullName && (
                  <p className="text-red-500 text-xs mt-1">{errors.fullName}</p>
                )}
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-medium mb-1">Email</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400 ${
                    errors.email ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="john@example.com"
                />
                {errors.email && (
                  <p className="text-red-500 text-xs mt-1">{errors.email}</p>
                )}
              </div>

              {/* Promo code */}
              <div>
                <label className="block text-sm font-medium mb-1">Promo code</label>
                <PromoCodeInput
                  value={formData.promoCode}
                  onChange={(v) => {
                    setFormData({ ...formData, promoCode: v });
                    setErrors((p) => ({ ...p, promoCode: '' }));
                  }}
                  onApply={handleApplyPromo}
                  applied={promoApplied}
                />
                {errors.promoCode && (
                  <p className="text-red-500 text-xs mt-1">{errors.promoCode}</p>
                )}
                {promoApplied && (
                  <p className="text-green-600 text-sm mt-1">
                    10% discount applied!
                  </p>
                )}
              </div>

              {/* Terms */}
              <label className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={agreeTerms}
                  onChange={(e) => setAgreeTerms(e.target.checked)}
                  className="rounded text-yellow-400 focus:ring-yellow-400"
                  required
                />
                <span className="text-sm text-gray-600">
                  I agree to the terms and safety policy
                </span>
              </label>
            </div>

            {/* ---------- RIGHT SIDE ---------- */}
            <div className="space-y-4">
              <BookingSummaryCard
                experience={experience}
                date={date}
                time={time}
                quantity={quantity}
              />
              <PriceSummary
                subtotal={subtotal}
                taxes={taxes}
                total={total}
                discount={discount}
              />
              <Button
                type="submit"
                disabled={!canPay}
                className="w-full"
                size="lg"
              >
                Pay and Confirm
              </Button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
};

export default Checkout;