import './globals.css';

export const metadata = {
  title: 'NEONHEX - Premium Cyberpunk Performance Tumblers',
  description: 'Built for after-dark carry. Keeps drinks cold up to 18 hours, locks in heat, and turns a daily carry into an industrial collectible.',
  authors: [{ name: 'NEONHEX Design Lab' }],
  openGraph: {
    title: 'NEONHEX - Premium Cyberpunk Performance Tumblers',
    description: 'Built for after-dark carry. Keeps drinks cold up to 18 hours, locks in heat, and turns a daily carry into an industrial collectible.',
    type: 'website',
  }
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Oxanium:wght@500;600;700;800&family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}

