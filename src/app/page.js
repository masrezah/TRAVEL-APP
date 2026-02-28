import db from "@/lib/db";
import HomeAnimated from "@/components/HomeAnimated"; // Import file yang barusan kita buat

export const metadata = {
  title: "BoyTravel_Yogya | Soul of Java",
  description: "Rasakan detak jantung Jawa di Yogyakarta.",
};

async function getFeaturedTrips() {
  try {
    const [trips] = await db.query("SELECT * FROM Trip ORDER BY createdAt DESC LIMIT 3");
    return JSON.parse(JSON.stringify(trips));
  } catch (error) {
    return [];
  }
}

export default async function HomePage() {
  // 1. Ambil data di Server (Biar cepat)
  const featuredTrips = await getFeaturedTrips();

  // 2. Tampilkan Halaman Animasi (dan kirim datanya)
  return <HomeAnimated featuredTrips={featuredTrips} />;
}