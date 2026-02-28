"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
// HAPUS IMPORT FOOTER INI (Sudah ada di layout.js)
// import Footer from "@/components/Footer"; 

// ... (Bagian CATEGORIES dan fadeVariants SAMA PERSIS, tidak saya ubah) ...
const CATEGORIES = [
  "ALL",
  "LUXURY TRANSPORT",
  "CORPORATE EVENTS",
  "VIP HOSPITALITY",
  "LOGISTICS SUPPORT"
];

const fadeVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" }
  },
  exit: { 
    opacity: 0, 
    y: -20, 
    transition: { duration: 0.3 } 
  }
};

export default function DestinationsAnimated({ trips = [] }) {
  const [activeTab, setActiveTab] = useState("ALL");

  // ... (Data Dummy SAMA PERSIS) ...
  const displayTrips = trips.length > 0 ? trips : [
    {
      id: 101,
      category: "LUXURY TRANSPORT",
      title: "Alphard Transformer VIP Daily",
      description: "Layanan sewa harian all-in dengan pengemudi berseragam formal. Unit tahun 2023+, amenities lengkap.",
      price: 3500000,
      quota: 5,
      isPopular: true,
      image: "https://images.unsplash.com/photo-1621996659490-6213b5894673?q=80&w=1000&auto=format&fit=crop"
    },
    // ... data dummy lainnya ...
  ];

  const filteredData = activeTab === "ALL" 
    ? displayTrips 
    : displayTrips.filter(item => item.category === activeTab);

  return (
    // HAPUS pb-16 md:pb-24 kalau Footer mau nempel paling bawah tanpa jarak aneh
    <div className="min-h-screen bg-stone-50 text-stone-800 font-sans">
      
      {/* --- HEADER SECTION --- */}
      <header className="pt-24 pb-10 px-6 md:px-12 text-center bg-white rounded-b-[2.5rem] shadow-sm mb-10">
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto"
        >
            <p className="text-blue-900 font-bold tracking-[0.2em] text-[10px] md:text-xs uppercase mb-3">
                Service Catalog
            </p>
            <h1 className="text-3xl md:text-5xl font-serif text-slate-900 mb-4 md:mb-6">
                Corporate Travel Solutions
            </h1>
            <p className="text-slate-500 text-sm md:text-lg font-light max-w-2xl mx-auto leading-relaxed">
                Telusuri koleksi layanan kami yang dirancang khusus untuk efisiensi dan kenyamanan agenda korporat Anda di Yogyakarta.
            </p>
        </motion.div>
      </header>

      {/* --- TABS NAVIGATION --- */}
      <div className="max-w-7xl mx-auto px-4 md:px-6 mb-8 md:mb-12">
        <div className="flex flex-wrap justify-center gap-2 md:gap-3">
            {CATEGORIES.map((cat) => (
                <button
                    key={cat}
                    onClick={() => setActiveTab(cat)}
                    className={`
                        relative px-4 py-2 md:px-6 md:py-3 rounded-full text-[10px] md:text-xs font-bold uppercase tracking-widest transition-all duration-300
                        ${activeTab === cat ? "text-white" : "text-slate-500 hover:text-slate-900 bg-white border border-slate-200"}
                    `}
                >
                    {activeTab === cat && (
                        <motion.div
                            layoutId="activeTab"
                            className="absolute inset-0 bg-blue-900 rounded-full"
                            transition={{ type: "spring", stiffness: 500, damping: 30 }}
                        />
                    )}
                    <span className="relative z-10">{cat}</span>
                </button>
            ))}
        </div>
      </div>

      {/* --- CONTENT GRID --- */}
      {/* Tambahkan padding bottom di sini saja (mb-20) biar konten tidak mepet footer */}
      <div className="max-w-7xl mx-auto px-4 md:px-6 mb-24">
        <AnimatePresence mode="wait">
            <motion.div 
                key={activeTab}
                initial="hidden"
                animate="visible"
                exit="exit"
                variants={{
                    visible: { transition: { staggerChildren: 0.1 } }
                }}
                className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
            >
                {filteredData.length === 0 ? (
                    <motion.div variants={fadeVariants} className="col-span-full text-center py-20">
                         <p className="text-slate-400 font-serif italic text-xl">
                           Belum ada layanan tersedia untuk kategori ini.
                         </p>
                    </motion.div>
                ) : (
                    filteredData.map((trip) => (
                        <motion.div 
                            key={trip.id} 
                            variants={fadeVariants}
                            layout
                            className="group h-full"
                        >
                            <Link href={`/trips/${trip.id}`} className="block h-full">
                                <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:shadow-blue-900/10 transition-all duration-500 hover:-translate-y-1 h-full flex flex-col border border-stone-100 relative">
                                    
                                    {/* IMAGE AREA */}
                                    <div className="aspect-[3/2] bg-stone-200 relative overflow-hidden">
                                        <div className="absolute top-3 left-3 flex flex-col gap-2 z-20">
                                            {trip.isPopular && (
                                                <span className="bg-blue-900 text-white text-[9px] font-bold px-2 py-1 rounded-full uppercase tracking-widest shadow-lg w-fit">
                                                    Best Seller
                                                </span>
                                            )}
                                        </div>

                                        {trip.quota > 0 && trip.quota <= 3 && (
                                            <div className="absolute top-3 right-3 bg-rose-600 text-white text-[9px] font-bold px-2 py-1 rounded-full z-20 uppercase tracking-widest shadow-lg">
                                                Limited
                                            </div>
                                        )}

                                        <Image 
                                            src={trip.image || "https://images.unsplash.com/photo-1464817739973-0128fe77aaa1?q=80&w=1000&auto=format&fit=crop"} 
                                            alt={trip.title}
                                            width={500} 
                                            height={333} 
                                            className="object-cover transition-transform duration-1000 group-hover:scale-110"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 via-transparent to-transparent opacity-80 group-hover:opacity-60 transition-opacity"></div>
                                    </div>
                                    
                                    {/* CONTENT AREA */}
                                    <div className="p-5 md:p-6 flex flex-col flex-grow relative">
                                        <span className="text-[9px] font-bold text-blue-700 uppercase tracking-[0.2em] mb-2 block truncate">
                                            {trip.category}
                                        </span>

                                        <div className="mb-3">
                                            <h3 className="text-xl md:text-2xl font-serif text-slate-900 leading-tight group-hover:text-blue-800 transition-colors line-clamp-2">
                                                {trip.title}
                                            </h3>
                                        </div>
                                        
                                        <p className="text-slate-500 text-xs md:text-sm line-clamp-2 leading-relaxed mb-6 font-light flex-grow">
                                            {trip.description}
                                        </p>
                                        
                                        {/* Footer Kartu */}
                                        <div className="flex justify-between items-end border-t border-slate-100 pt-4 mt-auto">
                                            <div>
                                                <div className="flex items-baseline gap-1">
                                                    <span className="text-[10px] text-slate-500 font-medium">IDR</span>
                                                    <span className="text-base md:text-lg font-bold text-slate-900">
                                                        {Number(trip.price).toLocaleString('id-ID')}
                                                    </span>
                                                </div>
                                            </div>
                                            
                                            <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-slate-50 border border-slate-200 flex items-center justify-center text-slate-400 group-hover:bg-blue-900 group-hover:border-blue-900 group-hover:text-white transition-all duration-300">
                                                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="7" y1="17" x2="17" y2="7"></line><polyline points="7 7 17 7 17 17"></polyline></svg>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        </motion.div>
                    ))
                )}
            </motion.div>
        </AnimatePresence>
      </div>

      {/* HAPUS FOOTER DI SINI AGAR TIDAK DOUBLE */}
      
    </div>
  );
}