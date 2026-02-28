import db from "@/lib/db";
import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    const { email, password } = await req.json();
    const [rows] = await db.query(
      "SELECT id, username, role FROM Users WHERE email = ? AND password = ?", 
      [email, password]
    );

    if (rows.length > 0) {
      return NextResponse.json({ user: rows[0] });
    } else {
      return NextResponse.json({ error: "Akun tidak ditemukan!" }, { status: 401 });
    }
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}