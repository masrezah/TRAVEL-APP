import db from "@/lib/db";
import { NextResponse } from "next/server";

// 1. GET: Ambil Daftar Pesanan (Untuk Admin)
export async function GET() {
  try {
    const query = `
      SELECT b.*, t.title as tripTitle, u.username as customerName, u.email as customerEmail
      FROM Booking b 
      JOIN Trip t ON b.tripId = t.id 
      JOIN Users u ON b.userId = u.id
      ORDER BY b.createdAt DESC
    `;
    const [rows] = await db.query(query);
    return NextResponse.json(rows);
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// 2. POST: Simpan Booking Baru + Validasi Kuota
export async function POST(req) {
  try {
    const { tripId, userId, waNumber, totalParticipants } = await req.json();

    // Cek Kuota di DB
    const [tripData] = await db.query("SELECT quota FROM Trip WHERE id = ?", [tripId]);
    const [bookedData] = await db.query(
      "SELECT SUM(totalParticipants) as total FROM Booking WHERE tripId = ? AND status != 'Cancelled'", 
      [tripId]
    );

    const sisaKuota = tripData[0].quota - (bookedData[0].total || 0);

    if (parseInt(totalParticipants) > sisaKuota) {
      return NextResponse.json(
        { error: `Maaf, sisa kuota hanya ${sisaKuota} kursi.` }, 
        { status: 400 }
      );
    }

    // Simpan dengan mencatat userId dari user yang login
    const query = `
      INSERT INTO Booking (tripId, userId, waNumber, totalParticipants, status) 
      VALUES (?, ?, ?, ?, 'Pending')
    `;
    await db.execute(query, [tripId, userId, waNumber, parseInt(totalParticipants)]);

    return NextResponse.json({ message: "Booking berhasil! Cek riwayat pesananmu." });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// 3. PUT & DELETE tetap sama seperti kodemu karena sudah benar
export async function PUT(req) {
  try {
    const { id, status } = await req.json();
    await db.execute("UPDATE Booking SET status = ? WHERE id = ?", [status, id]);
    return NextResponse.json({ message: "Status diperbarui" });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function DELETE(req) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");
    await db.execute("DELETE FROM Booking WHERE id = ?", [id]);
    return NextResponse.json({ message: "Pesanan dihapus" });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}