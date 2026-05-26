import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'HyperOS Dashboard',
  description: 'Xiaomi HyperOS Device Analytics Dashboard',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-dark antialiased">{children}</body>
    </html>
  );
}
