"use client";
import { useState } from "react";
import Link from "next/link";

export default function SignUpPage() {
  const [form, setForm] = useState({ username: "", email: "", password: "" });

  const handleSignUp = async (e) => {
    e.preventDefault();
    
    try {
      const res = await fetch("/api/auth/signup", {
        method: "POST",
        body: JSON.stringify(form),
        headers: { "Content-Type": "application/json" },
      });

      if (res.ok) {
        alert("Akun berhasil dibuat! Silakan Login, Cok.");
        // Redirect paksa ke halaman login
        window.location.href = "/login"; 
      } else {
        const data = await res.json();
        alert(data?.error || "Gagal daftar, coba username/email lain.");
      }
    } catch (err) {
      alert("Terjadi kesalahan koneksi, coba lagi.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-black px-4 text-black">
      <form onSubmit={handleSignUp} className="bg-white p-10 rounded-[3rem] shadow-2xl w-full max-w-md border-t-8 border-blue-600">
        <h2 className="text-3xl font-black italic uppercase mb-8 text-center tracking-tighter uppercase">
          Join BoyTravel
        </h2>
        
        <div className="space-y-4">
          <div className="space-y-1">
            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-2">Username</label>
            <input 
              name="username" 
              placeholder="reza_traveler" 
              className="w-full p-4 border rounded-2xl bg-gray-50 outline-none font-bold" 
              onChange={(e) => setForm({...form, username: e.target.value})} 
              required 
            />
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-2">Email Address</label>
            <input 
              name="email" 
              type="email" 
              placeholder="reza@example.com" 
              className="w-full p-4 border rounded-2xl bg-gray-50 outline-none font-bold" 
              onChange={(e) => setForm({...form, email: e.target.value})} 
              required 
            />
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-2">Password</label>
            <input 
              name="password" 
              type="password" 
              placeholder="••••••••" 
              className="w-full p-4 border rounded-2xl bg-gray-50 outline-none font-bold" 
              onChange={(e) => setForm({...form, password: e.target.value})} 
              required 
            />
          </div>

          <button className="w-full bg-blue-600 text-white font-black py-5 rounded-2xl hover:bg-blue-700 transition shadow-xl uppercase text-xs tracking-widest mt-4">
            Daftar Akun Sekarang
          </button>
        </div>

        <p className="mt-8 text-center text-[10px] font-bold text-gray-400 uppercase tracking-widest">
          Sudah punya akun? <Link href="/login" className="text-blue-600 underline">Login di sini</Link>
        </p>
      </form>
    </div>
  );
}