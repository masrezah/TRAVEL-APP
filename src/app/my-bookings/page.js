import db from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    // Kita JOIN 3 Tabel: Booking, User, dan Trip
    // Biar kita tau siapa yang pesen (User) dan paket apa (Trip)
    const query = `
      SELECT 
        b.id, 
        b.totalParticipants, 
        b.totalPrice, 
        b.status, 
        b.createdAt,
        u.name as userName, 
        u.email as userEmail,
        t.title as tripTitle,
        t.image as tripImage
      FROM Booking b
      JOIN User u ON b.userId = u.id
      JOIN Trip t ON b.tripId = t.id
      ORDER BY b.createdAt DESC
    `;
    
    const [rows] = await db.query(query);
    return NextResponse.json(rows);
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// Fitur Update Status (Misal dari Pending -> Paid)
export async function PUT(req) {
  try {
    const { id, status } = await req.json();
    await db.query("UPDATE Booking SET status = ? WHERE id = ?", [status, id]);
    return NextResponse.json({ message: "Status updated" });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}