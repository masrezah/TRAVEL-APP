"use client";
import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";

export default function ServicesAnimated() {
  const containerRef = useRef(null);

  const services = [
    {
      id: "01",
      // "Luxury Transport" lebih familiar di telinga klien umum daripada "Executive Transport"
      category: "LUXURY TRANSPORT",
      title: "Transportasi VIP & Mobilitas Eksekutif", 
      desc: "Armada kelas bisnis (Alphard, Vellfire, Camry) dengan pengemudi profesional yang memprioritaskan ketepatan waktu, keamanan, dan kerahasiaan klien. Layanan mencakup penjemputan VIP di YIA dan mobilitas harian eksekutif.",
      image: "https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&q=80&w=1200", 
      cta: "Pesan Sekarang"
    },
    {
      id: "02",
      // "Corporate Events" sangat jelas, menghindari istilah teknis "MICE" yang mungkin asing bagi sebagian HR/Admin
      category: "CORPORATE EVENTS",
      title: "Gathering Perusahaan & Wisata Insentif", 
      desc: "Pererat soliditas tim melalui program Gathering atau Team Building yang terukur. Kami menangani manajemen *end-to-end*: mulai dari pemilihan venue meeting, akomodasi bintang 5, hingga aktivitas outbound yang menyegarkan.",
      image: "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&q=80&w=1200", 
      cta: "Pesan Sekarang"
    },
    {
      id: "03",
      // "VIP Hospitality" langsung memberikan kesan pelayanan tamu penting/khusus
      category: "VIP HOSPITALITY",
      title: "Jamuan Bisnis & Hospitalitas Eksklusif", 
      desc: "Kesan pertama adalah segalanya. Kami menyediakan akses reservasi prioritas ke restoran *fine dining* terbaik atau *private venue* di Yogyakarta untuk menjamu klien penting Anda. Suasana kondusif, privat, dan mewah untuk melancarkan negosiasi bisnis.",
      image: "https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&q=80&w=1200", 
      cta: "Pesan Sekarang"
    },
    {
      id: "04",
      // "Logistics Support" adalah istilah standar industri untuk dukungan operasional perjalanan dinas
      category: "LOGISTICS SUPPORT",
      title: "Manajemen Logistik & Kunjungan Lapangan", 
      desc: "Manajemen perjalanan khusus untuk kunjungan lapangan (Pabrik, Proyek, atau Cabang). Kami mengatur rute konvoi yang efisien, standar keamanan kendaraan yang ketat, dan manajemen waktu presisi agar agenda inspeksi berjalan tanpa hambatan.",
      image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=1200", 
      cta: "Pesan Sekarang"
    }
  ];

  return (
    <div ref={containerRef} className="min-h-screen bg-white text-slate-900 font-sans pt-32 pb-24 overflow-hidden">
      
      {/* --- HEADER SECTION (Fade Up Animation) --- */}
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="max-w-4xl mx-auto px-6 text-center mb-24"
      >
        <span className="text-blue-900 font-bold uppercase tracking-[0.2em] text-xs mb-4 block">
          BoyTravel Corporate Solutions
        </span>
        <h1 className="text-4xl md:text-6xl font-serif text-slate-900 mb-6 leading-tight">
          Efficiency Meets <span className="italic text-slate-400">Excellence.</span>
        </h1>
        <p className="text-slate-500 text-lg font-light leading-relaxed max-w-2xl mx-auto">
          Mitra perjalanan strategis untuk kebutuhan bisnis Anda di Yogyakarta. Fokus kami adalah presisi logistik, sehingga Anda bisa fokus pada pertumbuhan bisnis.
        </p>
      </motion.div>

      {/* --- ZIG-ZAG SERVICE LIST (Scroll Reveal Animation) --- */}
      <div className="max-w-7xl mx-auto px-6 space-y-24 md:space-y-32">
        {services.map((item, index) => {
          const isReverse = index % 2 === 1;
          
          return (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 100 }} // Mulai dari bawah & transparan
              whileInView={{ opacity: 1, y: 0 }} // Naik ke posisi normal saat di-scroll
              viewport={{ once: true, margin: "-100px" }} // Trigger animasi sebelum elemen muncul penuh
              transition={{ duration: 0.8, delay: index * 0.1 }} // Efek stagger (jeda tiap item)
              className={`flex flex-col md:flex-row items-center gap-12 lg:gap-20 ${
                isReverse ? 'md:flex-row-reverse' : ''
              }`}
            >
              
              {/* IMAGE SIDE (Zoom In Effect) */}
              <div className="w-full md:w-1/2 group">
                <motion.div 
                   whileHover={{ scale: 1.02 }} // Efek hover halus
                   transition={{ duration: 0.5 }}
                   className="relative h-[350px] lg:h-[450px] w-full rounded-2xl overflow-hidden shadow-2xl shadow-slate-200 border border-slate-100"
                >
                  <Image 
                    src={item.image} 
                    alt={item.title} 
                    fill 
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                  <div className="absolute inset-0 bg-slate-900/5 group-hover:bg-transparent transition-colors duration-500"></div>
                </motion.div>
              </div>

              {/* TEXT SIDE (Slide In) */}
              <motion.div 
                className="w-full md:w-1/2 space-y-6"
                // Animasi teks geser sedikit saat muncul
                initial={{ opacity: 0, x: isReverse ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                <div className="flex items-center gap-4">
                  <span className="text-slate-300 font-mono text-xl font-bold">
                    {item.id}
                  </span>
                  <span className="h-px w-12 bg-slate-300"></span>
                  <span className="text-blue-900 font-bold uppercase tracking-widest text-xs">
                    {item.category}
                  </span>
                </div>
                
                <h2 className="text-3xl md:text-4xl font-serif text-slate-900 leading-tight">
                  {item.title}
                </h2>
                
                <p className="text-slate-600 text-base leading-relaxed font-normal">
                  {item.desc}
                </p>

                <div className="pt-4">
                  <Link 
                    href="/contact" 
                    className="group inline-flex items-center gap-3 px-8 py-3 bg-slate-900 text-white rounded-md text-xs font-bold uppercase tracking-widest hover:bg-blue-900 transition-all duration-300 shadow-lg hover:shadow-xl"
                  >
                    {item.cta}
                    <span className="group-hover:translate-x-1 transition-transform">→</span>
                  </Link>
                </div>
              </motion.div>

            </motion.div>
          );
        })}
      </div>

      {/* --- FOOTER CTA (Simple Fade In) --- */}
      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="mt-32 bg-slate-50 py-20 text-center px-6 border-t border-slate-200"
      >
        <h3 className="text-2xl font-serif text-slate-900 mb-4">
          Butuh Penawaran Khusus Korporat?
        </h3>
        <p className="text-slate-500 mb-8 max-w-lg mx-auto leading-relaxed">
          Hubungi tim sales kami untuk mendapatkan <strong>Corporate Rate</strong> dan kontrak kerjasama jangka panjang.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <a 
            href="mailto:corporate@boytravel.com" 
            className="px-8 py-4 border border-slate-300 text-slate-700 rounded-md text-xs font-bold uppercase tracking-widest hover:border-slate-900 hover:text-slate-900 transition-colors bg-white"
          >
            Kirim Email
          </a>
          <a 
            href="https://wa.me/6281234567890" 
            className="px-8 py-4 bg-blue-900 text-white rounded-md text-xs font-bold uppercase tracking-widest hover:bg-slate-900 transition-colors shadow-md"
          >
            Pesan Sekarang
          </a>
        </div>
      </motion.div>

    </div>
  );
}