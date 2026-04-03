// src/lib/db.ts
import sql from 'mssql';

const config: sql.config = {
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  server: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT ?? 1433),
  database: process.env.DB_NAME,
  options: {
    encrypt: false,               // 本地连 Docker，一般关掉加密
    trustServerCertificate: true,
  },
};

let pool: sql.ConnectionPool | null = null;

export async function getPool() {
  if (!pool) {
    pool = await sql.connect(config);

    // 🔍 加一个调试语句，看看连的是哪台服务器、哪一个 DB
    const info = await pool.request().query(`
      SELECT DB_NAME() AS db, @@SERVERNAME AS serverName
    `);
    console.log('🟢 SQL 已连接到：', info.recordset[0]);
  }


  return pool;
}
