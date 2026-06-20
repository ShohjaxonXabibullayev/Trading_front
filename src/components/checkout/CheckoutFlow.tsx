'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { PaymentStep } from './PaymentStep';
import { VerificationStep } from './VerificationStep';
import { SuccessStep } from './SuccessStep';

export const CheckoutFlow = () => {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState<'payment' | 'verification' | 'success'>('payment');
  const [isLoading, setIsLoading] = useState(false);

  // Handlers for transitioning between steps simulating API calls
  const handlePaymentSubmit = () => {
    setIsLoading(true);
    // Simulate API delay for processing payment init
    setTimeout(() => {
      setIsLoading(false);
      setCurrentStep('verification');
    }, 1500);
  };

  const handleVerificationSubmit = (code: string) => {
    setIsLoading(true);
    // Simulate API delay for verifying OTP
    setTimeout(() => {
      setIsLoading(false);
      // In a real scenario, check if code is valid
      if (code === '481000' || code.length === 6) { // dummy check
        setCurrentStep('success');
      } else {
        // Handle error state (not implemented in this mock)
        console.error('Invalid code');
      }
    }, 2000);
  };

  const handleCancelVerification = () => {
    setCurrentStep('payment');
  };

  const handleDashboardRedirect = () => {
    router.push('/dashboard');
  };

  return (
    <>
      {currentStep === 'payment' && (
        <PaymentStep 
          onNext={handlePaymentSubmit} 
          isLoading={isLoading} 
        />
      )}
      
      {currentStep === 'verification' && (
        <VerificationStep 
          onVerify={handleVerificationSubmit} 
          onCancel={handleCancelVerification}
          isLoading={isLoading} 
        />
      )}
      
      {currentStep === 'success' && (
        <SuccessStep 
          onDashboard={handleDashboardRedirect} 
        />
      )}
    </>
  );
};
