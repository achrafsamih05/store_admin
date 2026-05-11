import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import '@/styles/globals.css';

import { Suspense } from 'react';

import BootstrapClient from '@/components/BootstrapClient';
import Navbar from '@/components/Navbar';
import BottomNav from '@/components/BottomNav';

export const metadata = {
  title: 'Shopy — Your everyday store',
  description:
    'Next.js + Bootstrap 5 + Firebase e-commerce demo with storefront and admin dashboard.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {/* Navbar uses useSearchParams → needs a Suspense boundary in App Router */}
        <Suspense fallback={null}>
          <Navbar />
        </Suspense>

        <main>{children}</main>

        <Suspense fallback={null}>
          <BottomNav />
        </Suspense>

        <BootstrapClient />
      </body>
    </html>
  );
}
