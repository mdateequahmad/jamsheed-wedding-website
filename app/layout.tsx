import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = { title: 'Jamsheed Hussain Junaidy | Wedding Invitation', description: 'Join us for the Nikah and Valima celebrations of Jamsheed Hussain Junaidy on 17 and 19 December 2026.', themeColor: '#f7f4ed' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }
