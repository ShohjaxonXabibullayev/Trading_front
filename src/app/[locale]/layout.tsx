import type {Metadata} from 'next';
import {Inter} from 'next/font/google';
import {NextIntlClientProvider} from 'next-intl';
import {getMessages} from 'next-intl/server';
import {Navbar} from '../../components/common/Navbar';
import '../../styles/globals.css';
import { headers } from 'next/headers';

const inter = Inter({subsets: ['latin', 'cyrillic']});

export const metadata: Metadata = {
  title: 'Trading Excellence Platform',
  description: 'Professional trading competition platform for masters of the market.',
};

export default async function RootLayout(
  props: {
    children: React.ReactNode;
    params: Promise<{locale: string}>;
  }
) {
  const params = await props.params;
  const { locale } = params;
  const { children } = props;
  const messages = await getMessages();
  
  const headersList = await headers();
  const fullPath = headersList.get('x-url') || '';
  const pathname = new URL(fullPath, 'http://localhost').pathname;
  const isAuthPage = pathname.endsWith('/login') || 
                    pathname.endsWith('/register') || 
                    pathname.endsWith('/forgot-password') ||
                    pathname.endsWith('/checkout') ||
                    pathname.includes('/login/') ||
                    pathname.includes('/register/') ||
                    pathname.includes('/forgot-password/') ||
                    pathname.includes('/checkout/') ||
                    pathname.includes('/dashboard') ||
                    pathname.includes('/dashboard/');

  return (
    <html lang={locale}>
      <body className={inter.className}>
        <NextIntlClientProvider messages={messages}>
          {!isAuthPage && <Navbar />}
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
