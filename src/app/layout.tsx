import { type Metadata } from 'next';
import '@/styles/global.css';
import { Analytics } from '@vercel/analytics/next';
import { inter } from '@/lib/fonts';

export const metadata: Metadata = {
  title: 'Analytics with Vercel',
  description: 'Practicing Analytics with Vercel',
  icons: {
    icon: '/assets/favicon.png'
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang='en' className={inter.className}>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
