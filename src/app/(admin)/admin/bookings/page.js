"use client";

import { useState, useEffect } from "react";

export default function BookingPage() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const res = await fetch("/api/bookings");
      const data = await res.json();
      
      // PERBAIKAN 1: Kita cek dulu, datanya beneran Array atau malah pesan Error?
      if (Array.isArray(data)) {
        setBookings(data);
      } else {
        console.error("Gagal ambil data (mungkin tabel belum ada):", data);
        setBookings([]); // Paksa jadi array kosong biar web gak crash
      }
    } catch (error) {
      console.error("Fetch error:", error);
      setBookings([]);
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (id, newStatus) => {
    const confirmUpdate = confirm(`Ubah status jadi ${newStatus}?`);
    if (!confirmUpdate) return;

    await fetch("/api/bookings", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status: newStatus }),
    });
    
    fetchBookings(); 
  };

  const formatDate = (dateString) => {
    if (!dateString) return "-";
    return new Date(dateString).toLocaleDateString("id-ID", {
      day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit"
    });
  };

  // PERBAIKAN 2: Pastikan bookings itu benar-benar array sebelum di-reduce
  const safeBookings = Array.isArray(bookings) ? bookings : [];
  
  // Hitung Omzet dengan aman
  const totalOmzet = safeBookings.reduce((acc, curr) => {
    return acc + (curr.status === 'PAID' ? Number(curr.totalPrice) : 0);
  }, 0);

  return (
    <div className="min-h-screen bg-slate-50 p-8 pt-32 font-sans">
      <div className="max-w-6xl mx-auto">
        
        <div className="flex justify-between items-end mb-8">
          <div>
            <h1 className="text-3xl font-serif text-slate-900 mb-2">Data Pesanan Masuk</h1>
            <p className="text-slate-500 text-sm">Pantau transaksi dan status pembayaran customer.</p>
          </div>
          <div className="bg-white px-4 py-2 rounded-lg border border-slate-200 shadow-sm">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest block">Total Omzet</span>
            <span className="text-xl font-bold text-blue-900">
              {/* Panggil hasil hitungan yang sudah aman tadi di sini */}
              Rp {totalOmzet.toLocaleString('id-ID')}
            </span>
          </div>
        </div>

        {/* --- TABEL PESANAN --- */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 border-b border-slate-200">
                <tr>
                  <th className="px-6 py-4 font-bold text-slate-500 uppercase text-[10px] tracking-widest">ID</th>
                  <th className="px-6 py-4 font-bold text-slate-500 uppercase text-[10px] tracking-widest">Customer</th>
                  <th className="px-6 py-4 font-bold text-slate-500 uppercase text-[10px] tracking-widest">Paket Wisata</th>
                  <th className="px-6 py-4 font-bold text-slate-500 uppercase text-[10px] tracking-widest">Total Bayar</th>
                  <th className="px-6 py-4 font-bold text-slate-500 uppercase text-[10px] tracking-widest">Tanggal</th>
                  <th className="px-6 py-4 font-bold text-slate-500 uppercase text-[10px] tracking-widest">Status</th>
                  <th className="px-6 py-4 font-bold text-slate-500 uppercase text-[10px] tracking-widest">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {loading ? (
                  <tr><td colSpan="7" className="px-6 py-8 text-center text-slate-400 font-bold">Memuat data...</td></tr>
                ) : safeBookings.length === 0 ? (
                  <tr><td colSpan="7" className="px-6 py-8 text-center text-slate-400 font-bold">Belum ada pesanan masuk / Tabel database bermasalah. Cek Console!</td></tr>
                ) : (
                  // PERBAIKAN 3: Gunakan safeBookings untuk nge-map datanya
                  safeBookings.map((item) => (
                    <tr key={item.id} className="hover:bg-slate-50 transition-colors">
                      <td className="px-6 py-4 font-mono text-slate-400">#{item.id}</td>
                      <td className="px-6 py-4">
                        <p className="font-bold text-slate-900">{item.userName}</p>
                        <p className="text-xs text-slate-500">{item.userEmail}</p>
                      </td>
                      <td className="px-6 py-4">
                        <p className="font-medium text-slate-700">{item.tripTitle}</p>
                        <p className="text-xs text-slate-500">{item.totalParticipants} Pax</p>
                      </td>
                      <td className="px-6 py-4 font-bold text-slate-900">
                        Rp {Number(item.totalPrice).toLocaleString('id-ID')}
                      </td>
                      <td className="px-6 py-4 text-slate-500 text-xs">
                        {formatDate(item.createdAt)}
                      </td>
                      <td className="px-6 py-4">
                        <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wide border ${
                          item.status === 'PAID' ? 'bg-green-100 text-green-700 border-green-200' :
                          item.status === 'CANCELLED' ? 'bg-red-100 text-red-700 border-red-200' :
                          'bg-yellow-100 text-yellow-700 border-yellow-200'
                        }`}>
                          {item.status}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <select 
                          value={item.status}
                          onChange={(e) => updateStatus(item.id, e.target.value)}
                          className="bg-white border border-slate-300 text-slate-600 text-xs rounded px-2 py-1 outline-none focus:border-blue-500 font-bold"
                        >
                          <option value="PENDING">Pending</option>
                          <option value="PAID">Lunas (Paid)</option>
                          <option value="CANCELLED">Batal</option>
                        </select>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  );
}