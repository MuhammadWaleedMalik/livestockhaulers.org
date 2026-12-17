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
      <aside data-deployment-contacts="" aria-label="Demo phone and admin sign-in" style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "0.5rem 1.5rem", padding: "0.75rem 1rem", borderTop: "1px solid #d8e0e7", background: "#f5f7f9", color: "#1e293b", fontSize: "0.875rem", lineHeight: 1.6 }}>
        <span><strong>Mock phone</strong> 12345678</span>
        <span><strong>Admin sign-in email</strong> admin@livestockhaulers.org</span>
      </aside>
      </body>
    </html>
  );
}
