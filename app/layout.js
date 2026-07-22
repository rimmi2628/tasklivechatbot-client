import './globals.css';

export const metadata = {
  title: 'AI Live Chat',
  description: 'Real-time chat with Gemini-powered replies and summaries',
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#0b0d12',
};

export default function RootLayout({ children }) {
  return (
    // suppressHydrationWarning covers attributes that browser extensions (dark-mode
    // tools, password managers) stamp onto <html> before React hydrates. It applies
    // to this element only - not recursively - so genuine mismatches deeper in the
    // tree are still reported.
    <html lang="en" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
