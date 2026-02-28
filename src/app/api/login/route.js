import db from "@/lib/db";
import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    const { username, password } = await req.json();

    // Cari admin di database
    const [rows] = await db.query(
      "SELECT * FROM Admin WHERE username = ? AND password = ?", 
      [username, password]
    );

    if (rows.length > 0) {
      // Jika cocok, kita kirim sukses (nanti bisa pakai JWT/Cookies)
      return NextResponse.json({ message: "Login Berhasil", user: rows[0].username });
    } else {
      return NextResponse.json({ error: "Username atau Password Salah" }, { status: 401 });
    }
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
