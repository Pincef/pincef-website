import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Pincef TalentBridge — Precision in Recruitment',
  description:
    'Intelligent automation for hiring teams and candidates. Transparent pricing shown in your local currency.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
