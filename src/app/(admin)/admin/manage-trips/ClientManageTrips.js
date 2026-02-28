"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link"; 
import { useRouter } from "next/navigation"; 

// --- IMPORT KOMPONEN BARU ---
import OmsetManageTrips from "./omsetManageTrips";

const CATEGORIES = [
  "SEMUA",
  "LUXURY TRANSPORT",
  "CORPORATE EVENTS",
  "VIP HOSPITALITY",
  "LOGISTICS SUPPORT"
];

const fadeVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.3 } },
  exit: { opacity: 0, scale: 0.95, transition: { duration: 0.2 } }
};

export default function ClientManageTrips({ trips = [], stats }) {
  const router = useRouter(); 
  const [activeTab, setActiveTab] = useState("SEMUA");
  const [isDeleting, setIsDeleting] = useState(false); 

  const handleDelete = async (id, title) => {
    const confirmDelete = confirm(`Yakin mau hapus paket "${title}"? Data akan hilang selamanya!`);
    if (!confirmDelete) return;

    setIsDeleting(true);

    try {
      const res = await fetch(`/api/trips?id=${id}`, { method: "DELETE" });
      if (res.ok) {
        alert("Paket berhasil dihapus!");
        router.refresh(); 
      } else {
        alert("Gagal menghapus data.");
      }
    } catch (error) {
      alert("Terjadi kesalahan sistem.");
    } finally {
      setIsDeleting(false);
    }
  };

  const filteredData = activeTab === "SEMUA" 
    ? trips 
    : trips.filter(item => item.category === activeTab);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans p-8 pt-28">
      
      {/* --- HEADER --- */}
      <div className="flex flex-col xl:flex-row justify-between items-start xl:items-end mb-8 gap-6">
        
        {/* Bagian Judul & Stats */}
        <div className="w-full xl:w-auto">
          <h1 className="text-3xl font-serif text-slate-900 mb-2">Manajemen Paket Wisata</h1>
          <p className="text-slate-500 text-sm mb-4">
            Kelola katalog produk travel kamu di sini.
          </p>

          {/* --- PANGGIL KOMPONEN OMSET DI SINI --- */}
          <OmsetManageTrips stats={stats} />
          
        </div>
        
        {/* Bagian Tombol & Filter */}
        <div className="flex flex-col items-end gap-4 w-full xl:w-auto">
            <Link 
                href="/admin/manage-trips/create" 
                className="bg-blue-900 text-white px-6 py-3 rounded-lg text-xs font-bold uppercase tracking-widest hover:bg-blue-800 shadow-lg hover:shadow-blue-900/30 transition-all flex items-center gap-2"
            >
                <span className="text-lg font-bold">+</span> Tambah Paket
            </Link>

            <div className="flex flex-wrap justify-end gap-2 bg-white p-1.5 rounded-lg border border-slate-200 shadow-sm">
                {CATEGORIES.map((cat) => (
                <button
                    key={cat}
                    onClick={() => setActiveTab(cat)}
                    className={`
                    px-4 py-2 rounded-md text-[10px] font-bold uppercase tracking-widest transition-all
                    ${activeTab === cat 
                        ? "bg-slate-800 text-white shadow-md" 
                        : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"}
                    `}
                >
                    {cat}
                </button>
                ))}
            </div>
        </div>
      </div>

      {/* --- GRID DATA --- */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        <AnimatePresence mode="wait">
          {filteredData.length === 0 ? (
            <motion.div 
              variants={fadeVariants} initial="hidden" animate="visible" 
              className="col-span-full py-20 text-center bg-white rounded-xl border border-dashed border-slate-300"
            >
               <p className="text-slate-400 text-sm font-bold uppercase tracking-widest">Tidak ada data paket di kategori ini.</p>
            </motion.div>
          ) : (
            filteredData.map((trip) => (
              <motion.div 
                key={trip.id} 
                layout
                initial="hidden" animate="visible" exit="exit" variants={fadeVariants}
                className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 border border-slate-200 transition-all duration-300 group flex flex-col"
              >
                {/* Image Area */}
                <div className="relative h-48 bg-slate-200 overflow-hidden">
                  <Image 
                    src={trip.image || "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800"} 
                    alt={trip.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                  
                  <div className={`absolute top-3 right-3 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wide shadow-md z-10 ${trip.quota > 0 ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'}`}>
                    {trip.quota > 0 ? 'Aktif' : 'Nonaktif'}
                  </div>
                </div>

                {/* Content Area */}
                <div className="p-5 flex flex-col flex-grow">
                  <div className="mb-4">
                    <span className="text-[10px] font-bold text-blue-700 uppercase mb-2 block tracking-wider truncate">
                      {trip.category || "General"}
                    </span>
                    <h3 className="text-sm font-bold text-slate-900 leading-snug mb-2 line-clamp-2 min-h-[2.5em]" title={trip.title}>
                      {trip.title}
                    </h3>
                    <p className="text-slate-500 text-xs line-clamp-2 leading-relaxed">
                      {trip.description}
                    </p>
                  </div>

                  <div className="mt-auto pt-4 border-t border-slate-100 flex justify-between items-end">
                     <div>
                        <p className="text-[10px] text-slate-400 uppercase font-bold tracking-wider mb-1">Harga</p>
                        <p className="font-bold text-slate-900 text-sm">
                          Rp {Number(trip.price).toLocaleString('id-ID')}
                        </p>
                     </div>
                     <div className="text-right">
                        <p className="text-[10px] text-slate-400 uppercase font-bold tracking-wider mb-1">Sisa</p>
                        <p className={`font-bold text-sm ${trip.quota < 5 ? 'text-red-500' : 'text-emerald-600'}`}>
                          {trip.quota} Pax
                        </p>
                     </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="bg-slate-50 px-5 py-3 border-t border-slate-100 flex gap-3">
                    <Link 
                        href={`/admin/manage-trips/edit/${trip.id}`} 
                        className="flex-1 text-center bg-white border border-slate-300 text-slate-600 py-2 rounded-lg text-xs font-bold uppercase tracking-wider hover:bg-slate-800 hover:text-white hover:border-slate-800 transition-all"
                    >
                        Edit
                    </Link>

                    <button 
                        onClick={() => handleDelete(trip.id, trip.title)}
                        disabled={isDeleting}
                        className="flex-1 bg-white border border-slate-300 text-slate-600 py-2 rounded-lg text-xs font-bold uppercase tracking-wider hover:bg-red-600 hover:text-white hover:border-red-600 transition-all disabled:opacity-50"
                    >
                        {isDeleting ? "..." : "Hapus"}
                    </button>
                </div>

              </motion.div>
            ))
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}