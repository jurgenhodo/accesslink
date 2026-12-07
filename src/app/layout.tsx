import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'AccessLink | NYC Resources',
  description: 'Find official NYC resources for employment, health care, legal help, English classes, and everyday needs.',
};
const initialTheme = "try{var t=localStorage.getItem('accesslink-theme');if(t==='light'||t==='dark')document.documentElement.dataset.theme=t}catch(e){}";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en" suppressHydrationWarning>
    <head><script dangerouslySetInnerHTML={{ __html: initialTheme }} /></head>
    <body>{children}</body>
  </html>;
}
