import { AuthLayout } from '@/components/auth/AuthLayout';
import { ForgotPasswordFlow } from '@/components/auth/ForgotPasswordFlow';

export default function ForgotPasswordPage() {
  return (
    <AuthLayout type="forgot-password">
      <ForgotPasswordFlow />
    </AuthLayout>
  );
}
