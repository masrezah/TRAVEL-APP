"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function CreateForm() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  
  // Data Awal Kosong
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    price: "",
    quota: "",
    category: "LUXURY TRANSPORT", // Default
    image: "",
    startDate: "",
    endDate: ""
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      // Kirim ke API POST (Simpan Baru)
      const res = await fetch("/api/trips", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        alert("Mantap! Paket berhasil ditambahkan.");
        router.refresh();
        router.push("/admin/manage-trips"); // Balik ke list
      } else {
        const err = await res.json();
        alert("Gagal simpan: " + err.error);
      }
    } catch (error) {
      alert("Error sistem.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="pt-32">
      <form onSubmit={handleSubmit} className="bg-white p-8 rounded-xl shadow-sm border border-slate-200 space-y-6">
      
        {/* Judul & Kategori */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-xs font-bold uppercase text-slate-500 mb-2">Nama Paket</label>
            <input 
              type="text" name="title" required 
              placeholder="Contoh: Jogja Heritage Tour 3D2N"
              value={formData.title} onChange={handleChange}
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
            name="description" rows="4" required
            placeholder="Jelaskan fasilitas, itinerary singkat, dll..."
            value={formData.description} onChange={handleChange}
            className="w-full p-3 rounded-lg border border-slate-300 focus:border-blue-500 outline-none"
          ></textarea>
        </div>

        {/* Harga & Kuota */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-xs font-bold uppercase text-slate-500 mb-2">Harga (Rp)</label>
            <input 
              type="number" name="price" required 
              placeholder="0"
              value={formData.price} onChange={handleChange}
              className="w-full p-3 rounded-lg border border-slate-300 focus:border-blue-500 outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase text-slate-500 mb-2">Kuota / Stok</label>
            <input 
              type="number" name="quota" required 
              placeholder="10"
              value={formData.quota} onChange={handleChange}
              className="w-full p-3 rounded-lg border border-slate-300 focus:border-blue-500 outline-none"
            />
          </div>
        </div>

        {/* Tanggal (Opsional) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-xs font-bold uppercase text-slate-500 mb-2">Tanggal Mulai</label>
            <input 
              type="date" name="startDate" 
              value={formData.startDate} onChange={handleChange}
              className="w-full p-3 rounded-lg border border-slate-300 focus:border-blue-500 outline-none text-slate-600"
            />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase text-slate-500 mb-2">Tanggal Selesai</label>
            <input 
              type="date" name="endDate" 
              value={formData.endDate} onChange={handleChange}
              className="w-full p-3 rounded-lg border border-slate-300 focus:border-blue-500 outline-none text-slate-600"
            />
          </div>
        </div>

        {/* Link Gambar */}
        <div>
          <label className="block text-xs font-bold uppercase text-slate-500 mb-2">Link Gambar (URL)</label>
          <input 
            type="text" name="image" 
            placeholder="https://images.unsplash.com/..."
            value={formData.image} onChange={handleChange}
            className="w-full p-3 rounded-lg border border-slate-300 focus:border-blue-500 outline-none"
          />
          <p className="text-[10px] text-slate-400 mt-1">*Paste link gambar dari Unsplash atau Google Photos.</p>
        </div>

        {/* Tombol Simpan */}
        <div className="pt-4">
          <button 
            type="submit" 
            disabled={isLoading}
            className="w-full px-6 py-4 rounded-lg bg-blue-800 text-white font-bold text-sm hover:bg-blue-900 transition-all shadow-lg hover:shadow-blue-900/20 disabled:opacity-70"
          >
            {isLoading ? "Menyimpan Data..." : "Simpan Paket Baru"}
          </button>
        </div>

      </form>
    </div>
  );
}
