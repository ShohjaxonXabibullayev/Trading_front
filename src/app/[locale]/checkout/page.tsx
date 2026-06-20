import { CheckoutFlow } from '@/components/checkout/CheckoutFlow';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Checkout - Trading Excellence',
  description: 'Secure payment for Trading Excellence challenges.',
};

export default function CheckoutPage() {
  return <CheckoutFlow />;
}
