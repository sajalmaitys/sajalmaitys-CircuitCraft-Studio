import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'CircuitCraft Studio — The Wire School & Circuit Simulation CAD',
  description:
    'The wire-first electrical engineering suite. Practise on a live panel where nothing is live. Find a fault, isolate, lock out, test dead, and simulate circuits in real-time.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Archivo:ital,wdth,wght@0,100..125,700..900;1,100..125,700..900&family=JetBrains+Mono:ital,wght@0,400..800;1,400..800&family=Inter:wght@400;500;600;700;800&display=swap"
        />
      </head>
      <body className="min-h-screen w-full antialiased bg-[#F4F4F6] text-[#111214] font-sans">
        {children}
      </body>
    </html>
  );
}
