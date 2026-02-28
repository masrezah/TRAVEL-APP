"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function EditForm({ trip }) {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  
  // Masukkan data lama ke dalam state form
  const [formData, setFormData] = useState({
    id: trip.id,
    title: trip.title,
    description: trip.description,
    price: trip.price,
    quota: trip.quota,
    category: trip.category || "LUXURY TRANSPORT", // Default value
    image: trip.image || "",
    startDate: trip.startDate ? new Date(trip.startDate).toISOString().split('T')[0] : "",
    endDate: trip.endDate ? new Date(trip.endDate).toISOString().split('T')[0] : ""
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      // Kirim data ke API PUT yang sudah kita buat sebelumnya
      const res = await fetch("/api/trips", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        alert("Berhasil update data, Cok!");
        router.refresh(); // Refresh data
        router.push("/admin/manage-trips"); // Balik ke halaman list
      } else {
        const err = await res.json();
        alert("Gagal update: " + err.error);
      }
    } catch (error) {
      alert("Error sistem.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-8 rounded-xl shadow-sm border border-slate-200 space-y-6">
      
      {/* Judul & Kategori */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-xs font-bold uppercase text-slate-500 mb-2">Nama Paket</label>
          <input 
            type="text" name="title" required value={formData.title} onChange={handleChange}
            className="w-full p-3 rounded-lg border border-slate-300 focus:border-blue-500 outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-bold uppercase text-slate-500 mb-2">Kategori</label>
          <select 
            name="category" value={formData.category} onChange={handleChange}
            className="w-full p-3 rounded-lg border border-slate-300 focus:border-blue-500 outline-none bg-white"
          >
            <option value="LUXURY TRANSPORT">LUXURY TRANSPORT</option>
            <option value="CORPORATE EVENTS">CORPORATE EVENTS</option>
            <option value="VIP HOSPITALITY">VIP HOSPITALITY</option>
            <option value="LOGISTICS SUPPORT">LOGISTICS SUPPORT</option>
          </select>
        </div>
      </div>

      {/* Deskripsi */}
      <div>
        <label className="block text-xs font-bold uppercase text-slate-500 mb-2">Deskripsi</label>
        <textarea 
          name="description" rows="4" value={formData.description} onChange={handleChange}
          className="w-full p-3 rounded-lg border border-slate-300 focus:border-blue-500 outline-none"
        ></textarea>
      </div>

      {/* Harga & Kuota */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-xs font-bold uppercase text-slate-500 mb-2">Harga (Rp)</label>
          <input 
            type="number" name="price" required value={formData.price} onChange={handleChange}
            className="w-full p-3 rounded-lg border border-slate-300 focus:border-blue-500 outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-bold uppercase text-slate-500 mb-2">Kuota / Stok</label>
          <input 
            type="number" name="quota" required value={formData.quota} onChange={handleChange}
            className="w-full p-3 rounded-lg border border-slate-300 focus:border-blue-500 outline-none"
          />
        </div>
      </div>

      {/* Link Gambar */}
      <div>
        <label className="block text-xs font-bold uppercase text-slate-500 mb-2">Link Gambar (URL)</label>
        <input 
          type="text" name="image" value={formData.image} onChange={handleChange} placeholder="https://..."
          className="w-full p-3 rounded-lg border border-slate-300 focus:border-blue-500 outline-none"
        />
        <p className="text-[10px] text-slate-400 mt-1">*Ambil link gambar dari Unsplash atau upload manual ke hosting lain.</p>
      </div>

      {/* Tombol Simpan */}
      <div className="flex gap-4 pt-4">
        <button 
          type="button" 
          onClick={() => router.back()}
          className="px-6 py-3 rounded-lg border border-slate-300 text-slate-600 font-bold text-sm hover:bg-slate-50"
        >
          Batal
        </button>
        <button 
          type="submit" 
          disabled={isLoading}
          className="px-6 py-3 rounded-lg bg-blue-800 text-white font-bold text-sm hover:bg-blue-900 transition-all flex-grow shadow-lg"
        >
          {isLoading ? "Menyimpan..." : "Simpan Perubahan"}
        </button>
      </div>

    </form>
  );
}