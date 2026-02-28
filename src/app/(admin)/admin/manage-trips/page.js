import ClientManageTrips from "./ClientManageTrips";
import db from "@/lib/db";

// Matikan caching biar datanya selalu fresh tiap di-refresh
export const dynamic = "force-dynamic";

async function getData() {
  try {
    // 1. Ambil Data Trips (Logic Lama)
    const queryTrips = `
      SELECT 
        t.id, t.title, t.description, t.price, t.startDate, t.endDate, t.category, t.image,
        (t.quota - IFNULL(SUM(CASE WHEN b.status != 'Cancelled' THEN b.totalParticipants ELSE 0 END), 0)) as quota
      FROM Trip t
      LEFT JOIN Booking b ON t.id = b.tripId
      GROUP BY t.id
      ORDER BY t.id DESC
    `;
    
    // 2. Ambil Data Omset (Logic Baru)
    // Hitung total uang status PAID dan total kursi terjual
    const queryStats = `
      SELECT 
        SUM(totalPrice) as totalOmset,
        SUM(totalParticipants) as totalSold
      FROM Booking 
      WHERE status = 'PAID'
    `;

    // Jalankan kedua query secara paralel biar ngebut
    const [tripsResult, statsResult] = await Promise.all([
      db.query(queryTrips),
      db.query(queryStats)
    ]);

    return {
      trips: tripsResult[0],
      stats: statsResult[0][0] // Ambil baris pertama dari hasil stats
    };

  } catch (error) {
    console.error("Database Error:", error);
    return { trips: [], stats: { totalOmset: 0, totalSold: 0 } };
  }
}

export const metadata = {
  title: "Kelola Paket Wisata | Admin BoyTravel",
};

export default async function ManageTripsPage() {
  const data = await getData();
  
  // Konversi ke JSON plain object biar Client Component gak rewel
  const trips = JSON.parse(JSON.stringify(data.trips));
  const stats = JSON.parse(JSON.stringify(data.stats));

  return <ClientManageTrips trips={trips} stats={stats} />;
}