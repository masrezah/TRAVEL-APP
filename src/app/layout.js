import "./globals.css";
import { Inter } from "next/font/google";

// 👇 1. IMPORT NAVBAR & FOOTER
import Navbar from "@/components/Navbar"; 
import Footer from "@/components/Footer"; 

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "BoyTravel - Tour & Travel",
  description: "Solusi perjalanan wisata terbaik di Jogja",
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body className={inter.className}>
        
        {/* Navbar di paling atas */}
        <Navbar /> 
        
        {/* Konten Halaman (Destinations, Home, dll) masuk sini */}
        <main className="min-h-screen">
            {children}
        </main>

        {/* 👇 2. PASANG FOOTER DI SINI (Paling Bawah) */}
        <Footer /> 

      </body>
    </html>
  );
}