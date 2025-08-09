import mysql from "mysql";

export class DatabaseConnection {
  static DB = null;

  static DbConnection() {
    return new Promise((resolve) => {
      const pool = mysql.createPool({
        connectionLimit: process.env.CONNECTION_LIMIT,
        host: process.env.HOST_NAME,
        user: process.env.USER_NAME,
        password: process.env.PASSWORD,
        database: process.env.DATABASE,
        charset: 'utf8mb4'
      });

      pool.getConnection((err, connection) => {
        if (err) {
          console.log(err);
          reject(err.message);
        } else {
          connection.release();
          this.DB = pool;
          resolve("Connected to MySQL database");
        }
      });
    });
  }
}
