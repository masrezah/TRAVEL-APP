import db from "@/lib/db";
import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    const { username, email, password } = await req.json();

    const query = `INSERT INTO Users (username, email, password, role) VALUES (?, ?, ?, 'user')`;
    await db.execute(query, [username, email, password]);

    return NextResponse.json({ message: "Pendaftaran Berhasil!" });
  } catch (error) {
    return NextResponse.json({ error: "Username atau Email sudah terdaftar" }, { status: 400 });
  }
}