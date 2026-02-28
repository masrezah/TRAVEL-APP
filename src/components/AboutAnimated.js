"use client";
import { useRef, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useScroll, useTransform, useInView, useMotionValue, animate } from "framer-motion";

// --- KOMPONEN COUNTER (DURASI ELEGAN 4 DETIK) ---
function Counter({ value, duration = 4, decimals = 0 }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => {
    return latest.toLocaleString("en-US", {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    });
  });

  useEffect(() => {
    if (isInView) {
      // Menggunakan durasi 4 detik agar pergerakan angka sangat halus
      animate(count, value, { duration: duration, ease: [0.33, 1, 0.68, 1] });
    }
  }, [isInView, value, count, duration]);

  return <motion.span ref={ref}>{rounded}</motion.span>;
}

export default function AboutAnimated() {
  const containerRef = useRef(null);

  const stats = [
    { value: 1.2, suffix: "k+", label: "Happy Clients", decimals: 1 },
    { value: 500, suffix: "+", label: "Corporate Trips", decimals: 0 },
    { value: 50, suffix: "+", label: "Luxury Fleets", decimals: 0 },
    { value: 24, suffix: "/7", label: "Support System", decimals: 0 },
  ];

  return (
    <div ref={containerRef} className="min-h-screen bg-white text-slate-900 font-sans pt-32 pb-24 overflow-x-hidden">
      
      {/* --- HERO SECTION --- */}
      <motion.div 
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="max-w-4xl mx-auto px-6 text-center mb-20"
      >
        <span className="text-blue-900 font-bold uppercase tracking-[0.2em] text-xs mb-4 block">
          Our Story
        </span>
        <h1 className="text-5xl md:text-7xl font-serif text-slate-900 mb-8 leading-tight">
          Dedicated to <br/> <span className="italic text-slate-400">Perfection.</span>
        </h1>
      </motion.div>

      {/* --- MAIN STORY --- */}
      <div className="max-w-7xl mx-auto px-6 mb-32">
        <div className="flex flex-col md:flex-row items-center gap-12 lg:gap-20">
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
            className="w-full md:w-1/2 relative"
          >
            <div className="aspect-[4/5] md:aspect-square relative rounded-2xl overflow-hidden shadow-2xl shadow-slate-200 group">
               <Image 
                 src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1000" 
                 alt="BoyTravel Office Culture"
                 fill
                 className="object-cover transition-transform duration-[4s] group-hover:scale-105"
               />
               <motion.div 
                 initial={{ scale: 0, opacity: 0 }}
                 whileInView={{ scale: 1, opacity: 1 }}
                 transition={{ delay: 1, type: "spring", stiffness: 50, damping: 15 }}
                 className="absolute bottom-8 left-8 bg-white p-6 rounded-tl-2xl rounded-br-2xl shadow-lg max-w-[200px]"
               >
                  <p className="text-4xl font-serif text-blue-900 mb-1">5+</p>
                  <p className="text-xs font-bold uppercase tracking-widest text-slate-500">Years of Excellence</p>
               </motion.div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, delay: 0.4 }}
            className="w-full md:w-1/2 space-y-8"
          >
            <h2 className="text-3xl md:text-4xl font-serif text-slate-900 leading-tight">
              Mewujudkan Standar Baru Pariwisata Yogyakarta.
            </h2>
            <div className="space-y-6 text-slate-600 text-lg leading-relaxed font-light">
              <p>
                <strong>BoyTravel_Yogya</strong> hadir untuk mendefinisikan ulang kemewahan dalam perjalanan bisnis dan wisata. Kami percaya setiap detik agenda Anda di Yogyakarta adalah investasi berharga.
              </p>
              <p>
                Tim lokal kami berdedikasi tinggi untuk memastikan logistik yang presisi dan pelayanan yang tulus khas jiwa Jawa.
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* --- STATS SECTION (COUNTER ANIMATION) --- */}
      <div className="bg-slate-50 py-20 mb-24 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
            {stats.map((stat, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.3, duration: 1 }}
              >
                <p className="text-4xl md:text-5xl font-serif text-blue-900 mb-2">
                  <Counter value={stat.value} decimals={stat.decimals} />
                  {stat.suffix}
                </p>
                <p className="text-xs font-bold uppercase tracking-widest text-slate-500">
                  {stat.label}
                </p>
              </motion.div>
            ))}
        </div>
      </div>

      {/* --- LOCATION & CONTACT (MAP 100% FIXED) --- */}
      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.5 }}
        className="max-w-7xl mx-auto px-6"
      >
        <div className="bg-slate-900 text-white rounded-[2.5rem] overflow-hidden shadow-2xl flex flex-col lg:flex-row">
          
          <div className="lg:w-1/2 p-12 md:p-16 relative">
            <div className="relative z-10 space-y-10">
              <h2 className="text-3xl font-serif italic mb-4">Visit Our Office</h2>
              <div className="space-y-8">
                <div>
                   <p className="text-xs font-bold text-blue-400 uppercase tracking-widest mb-2">Alamat Kantor</p>
                   <p className="text-lg font-medium leading-relaxed">Jl. Malioboro No. 123, Sosromenduran, <br/>Gedong Tengen, Yogyakarta, 55271</p>
                </div>
                <div>
                    <p className="text-xs font-bold text-blue-400 uppercase tracking-widest mb-2">WhatsApp Line</p>
                    <p className="text-xl font-serif">+62 812 3456 7890</p>
                </div>
              </div>
              <div className="pt-6">
                <Link href="/contact" className="inline-block bg-white text-slate-900 px-8 py-3 rounded-md text-xs font-bold uppercase tracking-widest hover:bg-blue-50 transition-all duration-300">
                  Buat Janji Temu
                </Link>
              </div>
            </div>
          </div>

          <div className="lg:w-1/2 min-h-[450px] bg-slate-800 relative">
            {/* GOOGLE MAPS DENGAN PARAMETER LENGKAP - JANGAN DIUBAH SRC NYA */}
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3952.973164746654!2d110.3638403758623!3d-7.792652177339791!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e7a5742a17e3f3b%3A0xef36961c03303e3a!2sJl.%20Malioboro%2C%20Kota%20Yogyakarta%2C%20Daerah%20Istimewa%20Yogyakarta!5e0!3m2!1sid!2sid!4v1700000000000!5m2!1sid!2sid"
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen="" 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 w-full h-full grayscale hover:grayscale-0 transition-all duration-1000 opacity-90 hover:opacity-100"
            ></iframe>
          </div>
        </div>
      </motion.div>

    </div>
  );
}