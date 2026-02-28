import db from "@/lib/db";
import DestinationsAnimated from "@/components/DestinationsAnimated"; // Import yang baru kita buat

export const metadata = {
  title: "Destinations | BoyTravel Yogyakarta",
  description: "Temukan paket wisata eksklusif di Yogyakarta.",
};

// 1. Fungsi Fetching (Server-Side)
async function getTrips() {
  try {
    // Menggunakan query langsung biar cepat (Best Practice)
    const [trips] = await db.query("SELECT * FROM Trip ORDER BY createdAt DESC");
    // Serialisasi data Date object ke String
    return JSON.parse(JSON.stringify(trips));
  } catch (error) {
    console.error("Database Error: ", error.message);
    return [];
  }
}

export default async function DestinationsPage() {
  // 2. Ambil Data
  const trips = await getTrips();

  // 3. Tampilkan Komponen Animasi
  return <DestinationsAnimated trips={trips} />;
}