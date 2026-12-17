import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { Providers } from '@/components/Providers';
import { Toaster } from 'sonner';

const inter = Inter({ subsets: ['latin'] });
// ... (metadata omitted for brevity but actually replacement matches)

export const metadata: Metadata = {
  icons: {"icon":"/livestockhaulers.png"},

  title: "livestockhaulers",
  description: 'The premier network for livestock haulers and breeders.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <div data-domain-logo="true" style={{padding:"8px clamp(12px, 4vw, 56px)",borderBottom:"1px solid #d9dde3",background:"#fbfcfd",color:"#161d25"}}><a href="/" aria-label="livestockhaulers.org home" style={{display:"inline-flex",alignItems:"center",gap:8,color:"inherit",fontWeight:700,textDecoration:"none"}}><img src="/livestockhaulers.png" alt="" width="32" height="32" style={{objectFit:"contain"}} />livestockhaulers.org</a></div>
        
        <Providers>
          {children}
          <Toaster position="top-center" richColors />
        </Providers>
      </body>
    </html>
  );
}
