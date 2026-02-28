"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  // --- 1. SEMUA HOOKS WAJIB DIATAS ---
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [role, setRole] = useState(null);
  const [userName, setUserName] = useState(null);
  
  const pathname = usePathname();

  // Efek Scroll & Auth
  useEffect(() => {
    // Cek Login (Pindahkan logika checkAuth kesini biar rapi)
    if (typeof window !== "undefined") {
      setRole(localStorage.getItem("userRole"));
      setUserName(localStorage.getItem("userName"));
    }
    
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [pathname]); // Dipanggil ulang saat ganti halaman

  const handleLogout = () => {
    if (confirm("Yakin ingin keluar?")) {
      localStorage.clear();
      setRole(null);
      setUserName(null);
      window.location.href = "/";
    }
  };

  // --- 2. LOGIKA PENGECEKAN HALAMAN (BARU BOLEH DISINI) ---
  // Kalau halaman admin, jangan tampilkan apa-apa (return null)
  // TAPI hooks di atas sudah tereksekusi, jadi React aman.
  if (pathname && pathname.startsWith("/admin")) {
    return null;
  }

  // --- 3. DATA MENU ---
  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Destinations", href: "/destinations" },
    { name: "Services", href: "/services" },
    { name: "About", href: "/about" },
  ];

  if (role === 'user') {
    navLinks.push({ name: "My Bookings", href: "/my-bookings" });
  }

  // --- 4. RENDER TAMPILAN ---
  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/90 backdrop-blur-md shadow-sm border-b border-gray-200/50 py-3"
          : "bg-white border-b border-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* LOGO */}
          <Link href="/" className="group flex items-center gap-1">
            <span className="text-xl md:text-2xl font-black italic tracking-tighter text-blue-600 uppercase">
              BoyTravel
            </span>
            <span className="text-xl md:text-2xl font-black italic tracking-tighter text-gray-800 uppercase group-hover:text-blue-600 transition-colors">
              _Yogya
            </span>
          </Link>

          {/* DESKTOP MENU */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`text-xs font-bold uppercase tracking-widest px-4 py-2 rounded-full transition-all duration-300 ${
                    isActive
                      ? "bg-blue-50 text-blue-600 shadow-sm"
                      : "text-gray-500 hover:text-blue-600 hover:bg-gray-50"
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </div>

          {/* AUTH BUTTONS (Desktop) */}
          <div className="hidden md:flex items-center gap-4">
            {role ? (
              <div className="flex items-center gap-4">
                <div className="text-right hidden lg:block">
                  <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Hello,</p>
                  <p className="text-xs font-black text-gray-800 uppercase">{userName}</p>
                </div>
                
                {role === 'admin' && (
                    <Link href="/admin" className="bg-slate-900 text-white px-4 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest hover:bg-slate-800">
                        Admin Panel
                    </Link>
                )}

                <button
                  onClick={handleLogout}
                  className="bg-gray-100 hover:bg-red-50 text-gray-600 hover:text-red-600 p-2.5 rounded-full transition-all"
                  title="Logout"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6a2.25 2.25 0 00-2.25 2.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15M12 9l-3 3m0 0l3 3m-3-3h12.75" />
                  </svg>
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-4">
                <Link href="/login" className="text-xs font-bold uppercase tracking-widest text-gray-500 hover:text-gray-900 transition-colors">
                  Log In
                </Link>
                <Link
                  href="/signup"
                  className="bg-gray-900 text-white px-6 py-2.5 rounded-full text-xs font-black uppercase tracking-widest hover:bg-blue-600 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300"
                >
                  Sign Up
                </Link>
              </div>
            )}
          </div>

          {/* MOBILE TOGGLE */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
          >
            {isOpen ? (
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 9h16.5m-16.5 6.75h16.5" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* MOBILE MENU */}
      <div
        className={`md:hidden bg-white border-b border-gray-100 overflow-hidden transition-all duration-500 ease-in-out ${
          isOpen ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="px-6 pt-4 pb-8 space-y-2 flex flex-col">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={`text-sm font-bold uppercase tracking-widest py-3 border-b border-gray-50 transition-colors ${
                  isActive ? "text-blue-600 pl-2" : "text-gray-500 hover:text-gray-900"
                }`}
              >
                {link.name}
              </Link>
            );
          })}

          <div className="pt-6 flex flex-col gap-4">
            {role ? (
              <>
                 {role === 'admin' && (
                    <Link 
                        href="/admin" 
                        className="w-full bg-slate-800 text-white py-3 rounded-xl text-xs font-black uppercase tracking-widest text-center"
                        onClick={() => setIsOpen(false)}
                    >
                        Admin Panel
                    </Link>
                 )}
                 <button
                    onClick={handleLogout}
                    className="w-full bg-red-50 text-red-600 py-3 rounded-xl text-xs font-black uppercase tracking-widest hover:bg-red-100 transition-colors"
                 >
                    Logout ({userName})
                 </button>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  onClick={() => setIsOpen(false)}
                  className="w-full border border-gray-200 text-gray-800 py-3 rounded-xl text-center text-xs font-black uppercase tracking-widest hover:border-gray-900 transition-colors"
                >
                  Log In
                </Link>
                <Link
                  href="/signup"
                  onClick={() => setIsOpen(false)}
                  className="w-full bg-blue-600 text-white py-3 rounded-xl text-center text-xs font-black uppercase tracking-widest hover:bg-blue-700 transition-colors"
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}