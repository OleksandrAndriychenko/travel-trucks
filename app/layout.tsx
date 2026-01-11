import './globals.css'
import TanstackProvider from '@/components/TanStackProvider/TanStackProvider'
import Header from '@/components/Header/Header'
import { Inter } from "next/font/google";
const inter = Inter({ subsets: ["latin", "cyrillic"] });

interface RootLayoutProps {
  children: React.ReactNode;
}


export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <TanstackProvider>
        <Header />
        {children}
        </TanstackProvider>
      </body>
    </html>
  );
}