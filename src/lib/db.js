// D:\nitatwebservice\w06\src\lib\db.js

import mysql from "mysql2/promise";

// ใช้ connection pool
const pool = mysql.createPool({
  host: process.env.MYSQL_HOST,
  port: process.env.MYSQL_PORT,        // แก้จาก post เป็น port
  user: process.env.MYSQL_USER,
  password: process.env.MYSQL_PASSWORD,
  database: process.env.MYSQL_DATABASE,

  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

// ฟังก์ชัน query
export async function query({ query, values = [] }) {
  try {
    const [rows] = await pool.execute(query, values);
    return rows;
  } catch (error) {
    console.error("DB ERROR:", error);
    throw error;
  }
}
