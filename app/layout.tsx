import './globals.css';

export const metadata = {
  title: 'Vercel Deployment AI Agent Demo',
  description: 'Minimal Next.js Application deployed automatically via AI Agent & GitHub Actions',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
