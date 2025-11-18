'use client';

import { useState } from 'react';
import StepOne from './step-one';
import { Logo } from '@/components/logo';

export default function OnboardingPage() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    // OneID data will be pre-filled here in a real scenario
    oneIdData: {
      fullName: 'Иванов Иван Иванович',
      pinfl: '12345678901234',
      dateOfBirth: '15.05.1985',
    },
    phoneNumber: '',
    photoUrl: '',
    categories: [],
    description: '',
    experience: '',
    serviceAreas: [],
    priceList: [],
  });

  const nextStep = () => setStep((prev) => prev + 1);
  const prevStep = () => setStep((prev) => prev - 1);

  const updateFormData = (newData: Partial<typeof formData>) => {
    setFormData((prev) => ({ ...prev, ...newData }));
  };

  return (
    <div className="flex min-h-screen flex-col items-center bg-muted/40 p-4 sm:p-6">
       <div className="absolute top-8 left-8">
          <Logo />
       </div>
      <div className="w-full max-w-lg mt-24">
        {step === 1 && (
          <StepOne 
            nextStep={nextStep} 
            data={formData} 
            updateFormData={updateFormData} 
          />
        )}
        {/* Other steps will be added here */}
      </div>
    </div>
  );
}
