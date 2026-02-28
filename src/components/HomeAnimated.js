"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";

// --- DATA TESTIMONI ---
const testimonials = [
  {
    id: 1,
    name: "Andini Putri",
    role: "Solo Traveler",
    text: "Pengalaman luar biasa! Pemandu dari BoyTravel sangat sopan dan tahu spot-spot foto tersembunyi yang tidak ada di Google Maps.",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150&h=150&auto=format&fit=crop",
    rating: 5
  },
  {
    id: 2,
    name: "Budi Santoso",
    role: "Family Trip",
    text: "Armada sangat bersih dan nyaman untuk anak-anak. Itinerari fleksibel, jadi kami tidak merasa terburu-buru saat di Borobudur.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150&h=150&auto=format&fit=crop",
    rating: 5
  },
  {
    id: 3,
    name: "Clarissa Utama",
    role: "Photography Enthusiast",
    text: "Sudah dua kali pakai jasa mereka. Sangat profesional dan tepat waktu. Rekomendasi utama untuk yang ingin ke Jogja tanpa ribet.",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=150&h=150&auto=format&fit=crop",
    rating: 5
  }
];

// --- DATA EXPLORE ---
const exploreItems = [
  { 
    id: 1, 
    title: "Destinasi", 
    sub: "Surga Tersembunyi", 
    desc: "Temukan lokasi eksotis yang belum terjamah di pelosok Yogyakarta.", 
    img: "https://images.unsplash.com/photo-1571235908642-0459c9475ac3?q=80&w=1170&auto=format&fit=crop", 
    link: "/destinations" 
  },
  { 
    id: 2, 
    title: "Layanan", 
    sub: "Premium Guide", 
    desc: "Pemandu lokal berpengalaman dengan armada transportasi yang selalu prima.", 
    img: "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?q=80&w=800&auto=format&fit=crop", 
    link: "/services" 
  },
  { 
    id: 3, 
    title: "Paket Wisata", 
    sub: "All-In Access", 
    desc: "Duduk manis, nikmati perjalanan tanpa pusing memikirkan logistik.", 
    img: "https://images.unsplash.com/photo-1517760444937-f6397edcbbcd?q=80&w=800", 
    link: "/destinations" 
  }
];

// --- DATA WHY CHOOSE US ---
const features = [
  { 
    num: "01", 
    title: "Kearifan Lokal", 
    desc: "Menguasai setiap sudut Yogyakarta dengan perspektif mendalam. Kami membuka akses ke destinasi budaya tersembunyi." 
  },
  { 
    num: "02", 
    title: "Fleksibilitas Waktu", 
    desc: "Perjalanan yang dikurasi mengikuti ritme kenyamanan Anda tanpa terikat jadwal yang kaku dan membosankan." 
  },
  { 
    num: "03", 
    title: "Pelayanan Prima", 
    desc: "Armada premium yang terawat sempurna serta pendamping perjalanan profesional dengan standar etika tinggi." 
  }
];

export default function HomeAnimated({ featuredTrips = [] }) {
  const ref = useRef(null);
  const [activeAccordion, setActiveAccordion] = useState(1);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  
  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "150%"]);

  return (
    <div ref={ref} className="min-h-screen bg-stone-50 text-stone-800 font-sans selection:bg-emerald-200 selection:text-emerald-900 overflow-x-hidden">
      
      {/* ================= HERO SECTION ================= */}
      <header className="relative h-screen h-svh w-full overflow-hidden flex items-center justify-center">
        <motion.div className="absolute inset-0 z-0" style={{ y: backgroundY }}>
          <Image 
            src="https://images.unsplash.com/photo-1596402184320-417e7178b2cd?q=80&w=1920&auto=format&fit=crop"
            alt="Golden Hour Yogyakarta"
            fill priority className="object-cover scale-105 lg:scale-110" quality={90}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-stone-900/10 to-stone-50/90"></div>
        </motion.div>

        <motion.div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-4 md:px-6" style={{ y: textY }}>
          <motion.p 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}
            className="text-white/90 font-medium tracking-[0.25em] uppercase text-xs md:text-sm mb-4 md:mb-6"
          >
            The Soul of Java
          </motion.p>
          <motion.h1 
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-serif text-white mb-6 md:mb-8 drop-shadow-lg tracking-tight"
          >
            Yogyakarta
          </motion.h1>
          <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5, delay: 0.6 }}>
            <Link href="#story" className="group flex flex-col items-center gap-3 text-white/80 hover:text-white transition-colors duration-300">
              <span className="text-[10px] md:text-xs uppercase tracking-widest bg-white/10 border border-white/20 px-6 py-3 rounded-full backdrop-blur-md group-hover:bg-white/20 transition-all">
                Mulai Perjalanan
              </span>
            </Link>
          </motion.div>
        </motion.div>
      </header>

      <main className="relative z-20 bg-stone-50">
        
        {/* ================= SECTION 1: STORY ================= */}
        <section id="story" className="py-16 md:py-20 lg:py-24 px-6 md:px-12 lg:px-20 bg-white">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 xl:gap-24 items-center">
              
              <motion.div 
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="space-y-6 md:space-y-8 order-2 lg:order-1"
              >
                <div className="space-y-3 md:space-y-4">
                    <p className="text-emerald-700 font-bold tracking-widest text-[10px] md:text-xs uppercase">Filosofi Kami</p>
                    <h2 className="text-4xl sm:text-5xl lg:text-6xl font-serif text-stone-900 leading-[1.1]">
                      Merawat <br/>
                      <span className="italic text-stone-400 font-light">Kenangan & Perjalanan.</span>
                    </h2>
                </div>
                
                <div className="w-16 h-[2px] bg-stone-200"></div>

                <div className="text-stone-600 text-base md:text-lg leading-relaxed font-light">
                  <p>
                    Setiap perjalanan memiliki ceritanya sendiri, dan BoyTravel hadir untuk menulisnya bersama Anda. Kami mengutamakan kenyamanan dan kehangatan dalam setiap rute—baik saat menelusuri sejarah <span className="text-stone-900 font-medium">Taman Sari</span> maupun bersantai di <span className="text-stone-900 font-medium">Kaliurang</span>. Mari ciptakan momen berharga yang akan Anda rindukan selamanya.
                  </p>
                </div>

                <div className="pt-2 md:pt-4">
                  <Link href="/about" className="group inline-flex items-center gap-2 text-xs md:text-sm font-bold uppercase tracking-[0.15em] text-stone-900 border-b-2 border-stone-200 pb-1 hover:text-emerald-800 hover:border-emerald-800 transition-all">
                    Baca Selengkapnya <span className="group-hover:translate-x-1 transition-transform">→</span>
                  </Link>
                </div>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="relative w-full aspect-[4/3] lg:aspect-square xl:aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl order-1 lg:order-2"
              >
                <Image 
                  src="https://images.unsplash.com/photo-1650198147183-4a802821f1ed?q=80&w=1171&auto=format&fit=crop"
                  alt="Taman Sari Yogyakarta Landscape"
                  fill className="object-cover hover:scale-105 transition-transform duration-1000 ease-out"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
              </motion.div>

            </div>
          </div>
        </section>

        {/* ================= SECTION: WHY CHOOSE US ================= */}
        <section className="py-16 md:py-20 px-6 bg-stone-900 text-stone-200">
            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-12">
                    {features.map((feature, i) => (
                        <motion.div 
                            key={i}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.2, duration: 0.6 }}
                            className="relative group p-2 md:p-4"
                        >
                            <h3 className="text-7xl md:text-8xl font-serif text-stone-800 absolute -top-8 md:-top-10 -left-2 md:-left-4 opacity-50 select-none group-hover:text-emerald-900/40 transition-colors duration-500">
                                {feature.num}
                            </h3>
                            <div className="relative z-10 border-l border-stone-700 pl-6 md:pl-8 group-hover:border-emerald-500 transition-colors duration-300">
                                <h4 className="text-xl md:text-2xl font-serif text-white mb-3 md:mb-4">{feature.title}</h4>
                                <p className="text-stone-400 font-light leading-relaxed text-sm">
                                    {feature.desc}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>

        {/* ================= SECTION: EXPLORE ACCORDION ================= */}
        <section className="py-20 md:py-24 px-4 bg-stone-100 rounded-t-[2.5rem] md:rounded-t-[4rem] -mt-10 relative z-20">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-10 md:mb-16">
               <h2 className="text-3xl md:text-4xl font-serif text-stone-900">Jelajahi Layanan</h2>
               <p className="text-stone-500 mt-3 font-light max-w-lg mx-auto text-sm md:text-base">Pilih kategori di bawah ini untuk melihat detail layanan premium kami.</p>
            </div>

            <div className="flex flex-col lg:flex-row gap-4 h-auto lg:h-[500px] w-full">
              {exploreItems.map((item) => (
                <motion.div
                  key={item.id}
                  layout
                  onClick={() => setActiveAccordion(item.id)}
                  onHoverStart={() => setActiveAccordion(item.id)}
                  className={`
                    relative rounded-3xl overflow-hidden cursor-pointer shadow-md border border-white/30
                    transition-all duration-500 ease-out
                    ${activeAccordion === item.id ? 'h-[350px] lg:h-full lg:flex-[3]' : 'h-[100px] lg:h-full lg:flex-[1]'}`}
                >
                  <Image 
                    src={item.img} 
                    alt={item.title} 
                    fill 
                    className={`object-cover transition-transform duration-1000 ${activeAccordion === item.id ? 'scale-100 grayscale-0' : 'scale-110 grayscale-[30%]'}`}
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <div className={`absolute inset-0 bg-stone-900 transition-opacity duration-500 ${activeAccordion === item.id ? 'opacity-30' : 'opacity-60'}`}></div>

                  <div className="absolute inset-0 p-6 md:p-8 flex flex-col justify-end">
                    <div className="flex items-center justify-between w-full">
                        <h3 className="font-serif text-2xl md:text-3xl text-white">
                            {item.title}
                        </h3>
                        <div className={`w-8 h-8 rounded-full bg-white/20 backdrop-blur flex items-center justify-center text-white transition-transform duration-300 ${activeAccordion === item.id ? '-rotate-45 bg-emerald-600' : 'rotate-0'}`}>
                            ↗
                        </div>
                    </div>

                    <AnimatePresence>
                      {activeAccordion === item.id && (
                        <motion.div
                          initial={{ opacity: 0, height: 0, marginTop: 0 }}
                          animate={{ opacity: 1, height: "auto", marginTop: 16 }}
                          exit={{ opacity: 0, height: 0, marginTop: 0 }}
                          className="overflow-hidden"
                        >
                          <p className="text-white/90 font-light text-sm md:text-base mb-6 leading-relaxed border-t border-white/30 pt-4 hidden md:block">
                            {item.desc}
                          </p>
                          <p className="text-white/90 font-light text-sm mb-4 border-t border-white/30 pt-2 block md:hidden">
                            {item.sub}
                          </p>
                          <Link href={item.link} className="inline-block px-5 py-2 bg-white text-stone-900 text-[10px] md:text-xs font-bold uppercase tracking-widest rounded-full hover:bg-emerald-500 hover:text-white transition-colors">
                            Lihat Detail
                          </Link>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ================= SECTION: TESTIMONIALS ================= */}
        <section className="py-20 md:py-24 px-6 bg-white overflow-hidden">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12 md:mb-16">
              <p className="text-emerald-700 font-bold tracking-widest text-[10px] md:text-xs uppercase mb-3">Testimoni</p>
              <h2 className="text-3xl md:text-5xl font-serif text-stone-900">Apa Kata Mereka</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {testimonials.map((t, i) => (
                <motion.div
                  key={t.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.6 }}
                  className="bg-stone-50 p-8 md:p-10 rounded-[2rem] border border-stone-100 flex flex-col justify-between hover:shadow-2xl hover:shadow-emerald-900/5 transition-all duration-500 group"
                >
                  <div>
                    <div className="flex gap-1 mb-6">
                      {[...Array(t.rating)].map((_, star) => (
                        <span key={star} className="text-emerald-600 text-lg">★</span>
                      ))}
                    </div>
                    <p className="text-stone-600 italic font-light leading-relaxed mb-8 text-sm md:text-base">
                      "{t.text}"
                    </p>
                  </div>
                  
                  <div className="flex items-center gap-4 pt-6 border-t border-stone-200/60">
                    <div className="relative w-12 h-12 rounded-full overflow-hidden grayscale group-hover:grayscale-0 transition-all duration-700 shadow-md">
                      <Image 
                        src={t.avatar} 
                        alt={t.name} 
                        fill 
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <h4 className="font-bold text-stone-900 text-sm">{t.name}</h4>
                      <p className="text-stone-400 text-[10px] uppercase tracking-widest mt-0.5">{t.role}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ================= SECTION: FEATURED TRIPS ================= */}
        <section className="py-20 md:py-24 px-6 bg-stone-50">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-end mb-10 md:mb-12 gap-6">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-emerald-700 mb-3">Pilihan Editor</p>
                <h2 className="text-3xl md:text-5xl font-serif text-stone-900">Paket Populer</h2>
              </div>
              <Link href="/destinations" className="hidden md:inline-flex px-8 py-3 border border-stone-300 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-stone-900 hover:text-white transition-all">
                Lihat Semua Paket
              </Link>
            </div>

            {featuredTrips.length === 0 ? (
              <div className="text-center py-20 border border-dashed border-stone-300 rounded-3xl bg-stone-100/50">
                <p className="text-stone-400 font-serif italic text-lg">Belum ada paket wisata aktif saat ini.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {featuredTrips.map((trip, i) => (
                  <motion.div
                    key={trip.id}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.2, duration: 0.6 }}
                  >
                    <Link href={`/trips/${trip.id}`} className="group block h-full">
                      <div className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-2 h-full flex flex-col border border-stone-100">
                        <div className="aspect-[4/3] bg-stone-200 relative overflow-hidden">
                           <Image 
                             src={trip.image || "https://images.unsplash.com/photo-1514890084135-f16d926f4d03?q=80&w=1170&auto=format&fit=crop"} 
                             alt={trip.title}
                             fill
                             className="object-cover transition-transform duration-1000 group-hover:scale-110"
                             sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                           />
                           <div className={`absolute top-4 left-4 px-3 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-wider z-10 ${trip.quota > 0 ? 'bg-white/90 text-stone-900' : 'bg-red-500 text-white'}`}>
                             {trip.quota > 0 ? `${trip.quota} Seats` : "Full Booked"}
                           </div>
                        </div>
                        <div className="p-6 md:p-8 flex flex-col flex-grow">
                          <h3 className="text-xl md:text-2xl font-serif text-stone-900 mb-2 leading-tight group-hover:text-emerald-700 transition-colors">
                            {trip.title}
                          </h3>
                          <p className="text-stone-500 text-xs md:text-sm line-clamp-2 leading-relaxed mb-6 font-light flex-grow">
                            {trip.description}
                          </p>
                          <div className="flex justify-between items-center border-t border-stone-100 pt-6 mt-auto">
                            <div>
                              <p className="text-[10px] uppercase text-stone-400 tracking-widest mb-1">Mulai Dari</p>
                              <p className="text-base md:text-lg font-bold text-stone-900">Rp {Number(trip.price).toLocaleString('id-ID')}</p>
                            </div>
                            <div className="w-8 h-8 md:w-10 md:h-10 rounded-full border border-stone-200 flex items-center justify-center text-stone-400 group-hover:bg-emerald-700 group-hover:text-white transition-all">
                              ↗
                            </div>
                          </div>
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </div>
            )}
            
            <div className="mt-8 text-center md:hidden">
                <Link href="/destinations" className="inline-flex px-8 py-3 border border-stone-300 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-stone-900 hover:text-white transition-all">
                    Lihat Semua Paket
                </Link>
            </div>
          </div>
        </section>

      </main>
      
    </div>
  );
}