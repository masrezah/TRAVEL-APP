import db from "@/lib/db";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

// 1. Fungsi Ambil Detail Trip dari Database
async function getTripDetail(id) {
  try {
    const [rows] = await db.query("SELECT * FROM Trip WHERE id = ?", [id]);
    return rows[0];
  } catch (error) {
    return null;
  }
}

export async function generateMetadata({ params }) {
  const trip = await getTripDetail(params.id);
  return {
    title: trip ? `${trip.title} | BoyTravel` : "Paket Tidak Ditemukan",
  };
}

export default async function TripDetailPage({ params }) {
  const trip = await getTripDetail(params.id);

  // Kalau ID ngawur/gak ada, lempar ke halaman 404
  if (!trip) return notFound();

  // Format Tanggal biar enak dibaca
  const formatDate = (date) => {
    return new Date(date).toLocaleDateString("id-ID", {
      day: "numeric", month: "long", year: "numeric"
    });
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans pb-24">
      
      {/* --- HERO IMAGE (Full Width Cinematic) --- */}
      <div className="relative h-[60vh] w-full bg-slate-200">
        <Image 
          src={trip.image || "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800"}
          alt={trip.title}
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
        
        {/* Tombol Back */}
        <Link href="/" className="absolute top-8 left-8 bg-white/20 backdrop-blur-md text-white px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-white hover:text-slate-900 transition-all">
          ← Kembali
        </Link>
      </div>

      {/* --- KONTEN UTAMA (Layout Split) --- */}
      <div className="max-w-7xl mx-auto px-6 -mt-32 relative z-10">
        <div className="flex flex-col lg:flex-row gap-12">
          
          {/* KOLOM KIRI: Deskripsi Detail */}
          <div className="w-full lg:w-2/3">
            <div className="bg-white p-8 md:p-12 rounded-t-3xl shadow-sm border-b border-slate-100">
              
              {/* Kategori & Judul */}
              <span className="text-blue-600 font-bold tracking-widest text-xs uppercase mb-3 block">
                {trip.category || "General Trip"}
              </span>
              <h1 className="text-3xl md:text-5xl font-serif text-slate-900 mb-6 leading-tight">
                {trip.title}
              </h1>

              {/* Info Singkat */}
              <div className="flex gap-6 text-sm text-slate-500 mb-8 border-y border-slate-100 py-6">
                <div>
                  <span className="block font-bold text-slate-900 uppercase text-[10px] tracking-widest mb-1">Durasi</span>
                  <span>3 Hari 2 Malam</span> {/* Bisa didinamiskan kalau ada data durasi */}
                </div>
                <div>
                  <span className="block font-bold text-slate-900 uppercase text-[10px] tracking-widest mb-1">Tanggal</span>
                  <span>{formatDate(trip.startDate)} - {formatDate(trip.endDate)}</span>
                </div>
                <div>
                  <span className="block font-bold text-slate-900 uppercase text-[10px] tracking-widest mb-1">Kuota</span>
                  <span className={trip.quota < 5 ? "text-red-500 font-bold" : ""}>
                    {trip.quota > 0 ? `Sisa ${trip.quota} Seat` : "Full Booked"}
                  </span>
                </div>
              </div>

              {/* Deskripsi Panjang */}
              <div className="prose prose-slate max-w-none">
                <h3 className="text-xl font-serif mb-4">Tentang Perjalanan Ini</h3>
                <p className="whitespace-pre-line leading-relaxed text-slate-600">
                  {trip.description}
                </p>
                
                {/* Dummy Itinerary (Pemanis) */}
                <h3 className="text-xl font-serif mt-8 mb-4">Highlights</h3>
                <ul className="list-disc pl-5 space-y-2 text-slate-600">
                  <li>Transportasi VIP AC dingin.</li>
                  <li>Makan siang prasmanan menu lokal autentik.</li>
                  <li>Dokumentasi foto & video profesional.</li>
                  <li>Pemandu wisata bersertifikat.</li>
                </ul>
              </div>
            </div>
          </div>

          {/* KOLOM KANAN: Booking Card (Sticky) */}
          <div className="w-full lg:w-1/3 lg:mt-32">
            <div className="bg-white p-8 rounded-3xl shadow-xl border border-slate-100 sticky top-8">
              <div className="flex justify-between items-end mb-6">
                <div>
                  <p className="text-xs text-slate-400 font-bold uppercase tracking-widest">Harga per Pax</p>
                  <p className="text-3xl font-serif font-bold text-slate-900">
                    Rp {Number(trip.price).toLocaleString('id-ID')}
                  </p>
                </div>
              </div>

              {/* Form Booking Sederhana */}
              {trip.quota > 0 ? (
                <div className="space-y-4">
                  <div className="p-4 bg-slate-50 rounded-xl border border-slate-200">
                    <p className="text-xs font-bold text-slate-500 uppercase mb-1">Jadwal Perjalanan</p>
                    <p className="font-bold text-slate-900">{formatDate(trip.startDate)}</p>
                  </div>
                  
                  {/* Tombol Booking WA */}
                  <a 
                    href={`https://wa.me/6281234567890?text=Halo Admin BoyTravel, saya mau booking paket: ${trip.title}`}
                    target="_blank"
                    className="block w-full py-4 bg-blue-800 text-white font-bold text-center rounded-xl hover:bg-blue-900 transition-all shadow-lg hover:shadow-blue-900/30 uppercase tracking-widest text-sm"
                  >
                    Booking via WhatsApp
                  </a>
                  
                  <p className="text-center text-[10px] text-slate-400">
                    *Pembayaran aman & konfirmasi instan via CS kami.
                  </p>
                </div>
              ) : (
                <div className="bg-red-50 text-red-600 p-4 rounded-xl text-center font-bold border border-red-100">
                  Maaf, Paket Ini Sudah Penuh (Sold Out)
                </div>
              )}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}