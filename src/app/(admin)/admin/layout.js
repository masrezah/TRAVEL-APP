"use client"; // <--- WAJIB ADA DI BARIS PERTAMA

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function AdminLayout({ children }) {
  const pathname = usePathname();

  // Daftar Menu Admin
  const menuItems = [
    { 
      name: "Dashboard", 
      href: "/admin", 
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect></svg>
      )
    },
    { 
      name: "Manajemen Paket", 
      href: "/admin/manage-trips", 
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>
      )
    },
    { 
      name: "Data Pesanan", 
      href: "/admin/bookings", 
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="1" x2="12" y2="23"></line><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>
      )
    },
  ];

  return (
    <div className="min-h-screen flex bg-slate-50 font-sans">
      
      {/* --- SIDEBAR KIRI (Tetap) --- */}
      <aside className="w-64 bg-slate-900 text-slate-300 fixed h-full z-40 hidden md:flex flex-col border-r border-slate-800 shadow-2xl">
        
        {/* Logo Area */}
        <div className="p-8 border-b border-slate-800">
           <h2 className="font-serif text-xl text-white tracking-wider font-bold">BOY TRAVEL</h2>
           <div className="flex items-center gap-2 mt-2">
             <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
             <p className="text-[10px] uppercase tracking-widest text-slate-500">Admin Panel</p>
           </div>
        </div>

        {/* Menu Navigasi */}
        <nav className="flex-1 p-4 space-y-2 mt-4">
           {menuItems.map((item) => {
             const isActive = pathname === item.href;
             return (
               <Link
                 key={item.href}
                 href={item.href}
                 className={`
                   flex items-center gap-4 px-4 py-3 rounded-lg text-sm font-bold transition-all duration-200 group
                   ${isActive 
                     ? "bg-blue-700 text-white shadow-lg shadow-blue-900/50 translate-x-1" 
                     : "hover:bg-slate-800 hover:text-white hover:translate-x-1"}
                 `}
               >
                 <span className={`${isActive ? "text-white" : "text-slate-500 group-hover:text-white"}`}>
                   {item.icon}
                 </span>
                 {item.name}
               </Link>
             )
           })}
        </nav>

        {/* Footer Sidebar */}
        <div className="p-6 border-t border-slate-800 bg-slate-900/50">
           <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center text-xs font-bold text-white">
                A
              </div>
              <div>
                <p className="text-xs font-bold text-white">Admin Boy</p>
                <p className="text-[10px] text-slate-500">Super Admin</p>
              </div>
           </div>
           <Link href="/" className="block w-full py-2 text-center border border-slate-700 rounded text-xs hover:bg-slate-800 text-slate-400 hover:text-white transition-colors">
              ← Kembali ke Website
           </Link>
        </div>
      </aside>

      {/* --- KONTEN KANAN --- */}
      <main className="flex-1 md:ml-64 relative">
        {children}
      </main>

    </div>
  );
}