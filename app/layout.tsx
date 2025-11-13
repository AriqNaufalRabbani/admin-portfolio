import './globals.css';
import { Inter } from 'next/font/google';
import Link from 'next/link';

const inter = Inter({ subsets: ['latin'] });

export const metadata = {
  title: 'Certificate & Projects CRUD',
  description: 'Next.js + Supabase demo',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body cz-shortcut-listen="true" className={inter.className + ' bg-base-200 min-h-screen'}>
        <nav className="w-full bg-base-100 shadow-sm">
          <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
            <Link href="/" className="font-bold text-lg">My Portfolio Admin</Link>
            <div className="flex gap-2">
              <Link href="/certificates" className="btn btn-ghost">Certificates</Link>
              <Link href="/projects" className="btn btn-ghost">Projects</Link>
            </div>
          </div>
        </nav>
        <main className="max-w-6xl mx-auto p-4">{children}</main>
      </body>
    </html>
);
}
