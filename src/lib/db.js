import mysql from 'mysql2/promise';

// Membuat pool koneksi agar lebih stabil dan cepat
const db = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: '1', // Sesuai password MariaDB kamu
  database: 'travel',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

export default db;