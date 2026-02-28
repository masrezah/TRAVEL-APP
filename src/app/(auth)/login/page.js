"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        body: JSON.stringify({ email, password }),
        headers: { "Content-Type": "application/json" },
      });

      const data = await res.json();

      if (res.ok) {
        // 1. Simpan Data Keamanan & Identitas
        localStorage.setItem("isLoggedIn", "true");
        localStorage.setItem("userRole", data.user.role);
        localStorage.setItem("userName", data.user.username);
        localStorage.setItem("userId", data.user.id); // PENTING: Untuk Fitur Transaksi

        // 2. REDIRECT PAKSA (Agar Navbar Update Otomatis)
        if (data.user.role === 'admin') {
          window.location.href = "/admin/manage-trips"; 
        } else {
          window.location.href = "/"; 
        }
      } else {
        setError(data.error || "Email atau Password salah!");
      }
    } catch (err) {
      setError("Server sedang bermasalah, Cok!");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-black px-4 text-black">
      <div className="bg-white p-10 rounded-[3rem] shadow-2xl w-full max-w-md border-t-8 border-blue-600">
        <h2 className="text-3xl font-black italic uppercase mb-8 text-center tracking-tighter">Sign In</h2>
        
        {error && <p className="bg-red-50 text-red-600 p-3 rounded-xl mb-6 text-xs font-bold text-center">{error}</p>}

        <form onSubmit={handleLogin} className="space-y-4">
          <input 
            type="email" 
            placeholder="Email" 
            className="w-full p-4 border rounded-2xl bg-gray-50 outline-none font-bold" 
            onChange={(e) => setEmail(e.target.value)} 
            required 
          />
          <input 
            type="password" 
            placeholder="Password" 
            className="w-full p-4 border rounded-2xl bg-gray-50 outline-none font-bold" 
            onChange={(e) => setPassword(e.target.value)} 
            required 
          />
          <button className="w-full bg-blue-600 text-white font-black py-4 rounded-2xl hover:bg-blue-700 transition uppercase text-xs tracking-widest">
            Masuk Ke Sistem
          </button>
        </form>
        
        <p className="mt-8 text-center text-[10px] font-bold text-gray-400 uppercase tracking-widest">
          Belum punya akun? <Link href="/signup" className="text-blue-600 underline">Join Now</Link>
        </p>
      </div>
    </div>
  );
}