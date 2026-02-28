import Link from "next/link"; // Import Link dulu

export default function OmsetManageTrips({ stats }) {
  const totalOmset = stats?.totalOmset || 0;
  const totalSold = stats?.totalSold || 0;

  return (
    <div className="flex gap-4 mt-4 xl:mt-0">
      
      {/* KARTU 1: TOTAL OMSET (Bisa Diklik ke Halaman Order) */}
      <Link href="/admin/bookings">
        <div className="bg-white px-5 py-3 rounded-xl border border-blue-100 shadow-sm flex items-center gap-3 hover:shadow-md hover:border-blue-300 hover:bg-blue-50 transition-all cursor-pointer group">
            <div className="w-10 h-10 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center text-lg group-hover:bg-blue-600 group-hover:text-white transition-colors">
                💰
            </div>
            <div>
                <p className="text-[10px] font-bold uppercase text-slate-400 tracking-widest group-hover:text-blue-600">Total Omset</p>
                <p className="text-lg font-bold text-slate-900">
                    Rp {Number(totalOmset).toLocaleString('id-ID')}
                </p>
            </div>
        </div>
      </Link>

      {/* KARTU 2: TOTAL TERJUAL */}
      <Link href="/admin/bookings">
        <div className="bg-white px-5 py-3 rounded-xl border border-green-100 shadow-sm flex items-center gap-3 hover:shadow-md hover:border-green-300 hover:bg-green-50 transition-all cursor-pointer group">
            <div className="w-10 h-10 rounded-full bg-green-50 text-green-600 flex items-center justify-center text-lg group-hover:bg-green-600 group-hover:text-white transition-colors">
                🎟️
            </div>
            <div>
                <p className="text-[10px] font-bold uppercase text-slate-400 tracking-widest group-hover:text-green-600">Total Terjual</p>
                <p className="text-lg font-bold text-slate-900">
                    {totalSold} Pax
                </p>
            </div>
        </div>
      </Link>

    </div>
  );
}