import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Kamil Aydın | Educator · Innovator · Technology Designer',
  description: 'Eğitimden teknolojiye, fikirden ürüne. Kamil Aydın; bilişim teknolojileri, robotik, kodlama, siber güvenlik ve eğitim teknolojileri.',
  metadataBase: new URL('https://kamilaydin.vercel.app'),
  icons: { icon: '/favicon.ico', shortcut: '/favicon.ico' },
  openGraph: { title: 'Kamil Aydın', description: 'Educator · Innovator · Technology Designer', type: 'website' },
  robots: { index: true, follow: true }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="tr"><body>{children}</body></html>;
}
