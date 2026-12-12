import './globals.css';
import type { Metadata } from 'next';
export const metadata: Metadata = { title: 'EnterpriseX | Simple ERP', description: 'Simple ERP dashboard demo' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
