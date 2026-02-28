import Link from "next/link";
import db from "@/lib/db";

export const dynamic = "force-dynamic";

async function getStats() {
  try {
    // Hitung Data Ringkas buat Dashboard
    const [trips] = await db.query("SELECT COUNT(*) as count FROM Trip");
    const [income] = await db.query("SELECT SUM(totalPrice) as total FROM Booking WHERE status = 'PAID'");
    const [pending] = await db.query("SELECT COUNT(*) as count FROM Booking WHERE status = 'PENDING'");

    return {
      tripCount: trips[0].count || 0,
      omzet: income[0].total || 0,
      pendingCount: pending[0].count || 0
    };
  } catch (error) {
    return { tripCount: 0, omzet: 0, pendingCount: 0 };
  }
}

export default async function AdminDashboard() {
  const stats = await getStats();

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-800">Dashboard</h1>
        <p className="text-slate-500">Ringkasan aktivitas BoyTravel.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {/* Card Omset */}
        <div className="bg-blue-900 text-white p-6 rounded-xl shadow-lg">
           <p className="text-blue-200 text-xs font-bold uppercase">Total Pemasukan</p>
           <h3 className="text-3xl font-bold">Rp {Number(stats.omzet).toLocaleString('id-ID')}</h3>
        </div>

        {/* Card Pending */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
           <p className="text-slate-400 text-xs font-bold uppercase">Menunggu Konfirmasi</p>
           <h3 className="text-3xl font-bold text-slate-800">{stats.pendingCount} <span className="text-lg text-slate-500 font-normal">Order</span></h3>
           {stats.pendingCount > 0 && <Link href="/admin/bookings" className="text-sm text-blue-600 font-bold hover:underline">Cek Order →</Link>}
        </div>

        {/* Card Produk */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
           <p className="text-slate-400 text-xs font-bold uppercase">Paket Aktif</p>
           <h3 className="text-3xl font-bold text-slate-800">{stats.tripCount} <span className="text-lg text-slate-500 font-normal">Paket</span></h3>
        </div>
      </div>
    </div>
  );
}