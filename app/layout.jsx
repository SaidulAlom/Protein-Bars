import './globals.css';

export const metadata = {
  title: 'Stride: Plant Protein Bars',
  description: 'Five bold flavours of plant protein bar. Pressed, not baked.',
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="locked">{children}</body>
    </html>
  );
}
