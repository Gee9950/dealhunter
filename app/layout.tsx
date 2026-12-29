import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = { title: 'DealHunter – Finde den nächsten Deal', description: 'Intelligente Deal- und Gewinnanalyse für Deutschland.' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="de"><body>{children}</body></html>; }
