import db from "@/lib/db";
import EditForm from "./EditForm";

// Fungsi ambil data trip berdasarkan ID
async function getTripById(id) {
  try {
    const [rows] = await db.query("SELECT * FROM Trip WHERE id = ?", [id]);
    return rows[0];
  } catch (error) {
    return null;
  }
}

export default async function EditTripPage({ params }) {
  // --- PERBAIKAN DI SINI ---
  // Kita harus 'await' params-nya dulu sebelum mengambil ID
  const { id } = await params; 
  
  const trip = await getTripById(id);

  if (!trip) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="bg-white p-8 rounded-xl shadow-lg text-center">
          <h2 className="text-2xl font-bold text-slate-800 mb-2">Data Tidak Ditemukan</h2>
          <p className="text-slate-500 mb-6">Paket wisata dengan ID <span className="font-mono bg-slate-100 px-2 py-1 rounded">{id}</span> tidak ada di database.</p>
          <a href="/admin/manage-trips" className="text-blue-600 hover:underline font-bold">← Kembali ke List</a>
        </div>
      </div>
    );
  }

  // Konversi data ke format JSON biasa biar gak error di Client Component
  const tripData = JSON.parse(JSON.stringify(trip));

  return (
    <div className="min-h-screen bg-slate-50 p-8 pt-24">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-4 mb-8">
            <a href="/admin/manage-trips" className="w-10 h-10 flex items-center justify-center rounded-full bg-white border border-slate-200 hover:bg-slate-100 transition-colors">
                ←
            </a>
            <div>
                <h1 className="text-2xl font-serif text-slate-900 leading-none">Edit Paket Wisata</h1>
                <p className="text-sm text-slate-500 mt-1">ID: {tripData.id} • {tripData.title}</p>
            </div>
        </div>
        
        {/* Panggil Form Edit */}
        <EditForm trip={tripData} />
      </div>
    </div>
  );
}