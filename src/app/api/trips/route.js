import db from "@/lib/db";
import { NextResponse } from "next/server";

// 1. AMBIL DATA (GET)
export async function GET() {
  try {
    // KITA MODIFIKASI QUERY-NYA:
    // Biar frontend 'trip.quota' ngebacanya sebagai 'Sisa Kuota', kita alias-kan hasil hitungan ke 'quota'
    // Jadi kalau sisa 0, di frontend otomatis tertulis "Sold Out" / Nonaktif
    const query = `
      SELECT 
        t.id, t.title, t.description, t.price, t.startDate, t.endDate, t.category, t.image,
        (t.quota - IFNULL(SUM(CASE WHEN b.status != 'Cancelled' THEN b.totalParticipants ELSE 0 END), 0)) as quota, 
        t.quota as originalQuota
      FROM Trip t
      LEFT JOIN Booking b ON t.id = b.tripId
      GROUP BY t.id
      ORDER BY t.id DESC
    `;
    
    const [rows] = await db.query(query);
    return NextResponse.json(rows || []);
  } catch (error) {
    console.error("Database Error:", error.message);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// 2. SIMPAN DATA BARU (POST)
export async function POST(req) {
  try {
    const data = await req.json();

    // VALIDASI INPUT (Biar gak error kalau kosong)
    if (!data.title || !data.price) {
      return NextResponse.json({ error: "Judul dan Harga wajib diisi!" }, { status: 400 });
    }

    // PERBAIKAN: Tambah kolom 'category' dan 'image'
    const query = `
      INSERT INTO Trip (title, description, price, quota, startDate, endDate, category, image) 
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `;

    const [result] = await db.execute(query, [
      data.title,
      data.description || "",
      parseInt(data.price) || 0,
      parseInt(data.quota) || 0,
      data.startDate || null,
      data.endDate || null,
      data.category || "General", // Default kategori
      data.image || ""            // Default image kosong
    ]);

    return NextResponse.json({ id: result.insertId, message: "Berhasil disimpan!" });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// 3. UPDATE DATA (PUT)
export async function PUT(req) {
  try {
    const data = await req.json();

    // PERBAIKAN: Tambah update 'category' dan 'image'
    const query = `
      UPDATE Trip 
      SET title=?, description=?, price=?, quota=?, startDate=?, endDate=?, category=?, image=? 
      WHERE id=?
    `;

    await db.execute(query, [
      data.title,
      data.description,
      parseInt(data.price),
      parseInt(data.quota),
      data.startDate,
      data.endDate,
      data.category,
      data.image,
      data.id
    ]);

    return NextResponse.json({ message: "Berhasil diupdate!" });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// 4. HAPUS DATA (DELETE)
export async function DELETE(req) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");

    if (!id) {
        return NextResponse.json({ error: "ID tidak ditemukan" }, { status: 400 });
    }

    await db.execute("DELETE FROM Trip WHERE id = ?", [id]);
    return NextResponse.json({ message: "Berhasil dihapus!" });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}