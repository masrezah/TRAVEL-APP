"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Footer() {
  const pathname = usePathname();

  // Sembunyikan di Admin
  if (pathname && pathname.startsWith("/admin")) {
    return null;
  }

  return (
    <footer className="bg-[#020617] text-slate-400 py-16 px-6 relative overflow-hidden font-sans border-t border-slate-800">
      
      {/* --- AMBIENT GLOW --- */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-emerald-500/5 blur-[120px] rounded-full pointer-events-none -translate-y-1/2 -translate-x-1/2"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* --- MAIN GRID --- */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 mb-16">
          
          {/* COL 1: BRAND IDENTITY */}
          <div className="lg:col-span-5 pr-0 lg:pr-12">
            <Link href="/" className="group flex items-center gap-3 w-fit mb-6">
               <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-emerald-700 rounded-lg flex items-center justify-center shadow-lg shadow-emerald-500/20 group-hover:scale-105 transition-transform duration-300">
                  <span className="font-serif text-xl font-bold italic text-white">B</span>
               </div>
               <span className="text-xl font-bold text-white tracking-tight group-hover:text-emerald-400 transition-colors">
                  BOYTRAVEL<span className="text-emerald-500">.</span>
               </span>
            </Link>

            <p className="text-sm leading-relaxed text-slate-400 font-light max-w-sm">
               Your premium travel partner in Yogyakarta. We provide luxury transport, custom itineraries, and VIP experiences tailored to your needs.
            </p>
          </div>

          {/* COL 2: EXPLORE (Links) */}
          <div className="lg:col-span-3">
             <h4 className="text-white text-xs font-bold uppercase tracking-[0.2em] border-l-2 border-emerald-500 pl-3 mb-8">Explore</h4>
             <ul className="space-y-4 text-sm font-light text-slate-400">
                {['Luxury Car Rental', 'Family Packages', 'Private Tours', 'Airport Transfer'].map((item) => (
                  <li key={item}>
                    <Link href="/services" className="hover:text-white hover:translate-x-1 transition-all inline-block">
                      {item}
                    </Link>
                  </li>
                ))}
             </ul>
          </div>

          {/* COL 3: HEADQUARTER (Clean Card) */}
          <div className="lg:col-span-4">
             <h4 className="text-white text-xs font-bold uppercase tracking-[0.2em] border-l-2 border-blue-500 pl-3 mb-8">Headquarter</h4>
             
             <div className="bg-white/[0.02] rounded-2xl p-6 border border-white/[0.05] space-y-6">
                
                {/* Alamat */}
                <div className="flex gap-4">
                   <div className="mt-1 w-5 h-5 flex items-center justify-center text-slate-500">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
                   </div>
                   <p className="text-sm text-slate-400 leading-relaxed font-light">
                      Jl. Malioboro No. 123,<br/>
                      Sosromenduran, Yogyakarta 55271
                   </p>
                </div>

                {/* Kontak */}
                <div className="space-y-3 pt-4 border-t border-white/5">
                    <a href="mailto:hello@boytravel.com" className="flex items-center gap-4 group">
                       <div className="w-5 h-5 flex items-center justify-center text-slate-500 group-hover:text-emerald-400 transition-colors">
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
                       </div>
                       <span className="text-sm text-slate-300 group-hover:text-white transition-colors">hello@boytravel.com</span>
                    </a>
                    
                    <a href="tel:+6281234567890" className="flex items-center gap-4 group">
                       <div className="w-5 h-5 flex items-center justify-center text-slate-500 group-hover:text-emerald-400 transition-colors">
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
                       </div>
                       <span className="text-sm text-slate-300 group-hover:text-white transition-colors">+62 812 3456 7890</span>
                    </a>
                </div>

             </div>
          </div>

        </div>

        {/* --- BOTTOM BAR --- */}
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-[10px] text-slate-600 uppercase tracking-widest font-bold">
            &copy; {new Date().getFullYear()} BoyTravel.
          </p>
          
          {/* SOCIAL ICONS */}
          <div className="flex items-center gap-6">
             <a href="#" className="text-slate-500 hover:text-white hover:scale-110 transition-all duration-300" aria-label="Instagram">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
             </a>
             <a href="#" className="text-slate-500 hover:text-white hover:scale-110 transition-all duration-300" aria-label="TikTok">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"></path></svg>
             </a>
             <a href="#" className="text-slate-500 hover:text-white hover:scale-110 transition-all duration-300" aria-label="X">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4l11.733 16h4.267l-11.733 -16z" /><path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772" /></svg>
             </a>
          </div>

          {/* STATUS */}
          <div className="flex items-center gap-2">
            <span className="relative flex h-1.5 w-1.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500"></span>
            </span>
            <span className="text-[9px] font-bold uppercase tracking-widest text-slate-500">
              System Online
            </span>
          </div>
        </div>

      </div>
    </footer>
  );
}