const mysql = require("mysql2");

const db = mysql.createPool({
  host: "localhost",
  user: "root",
  password: process.env.DB_PASSWORD || "123456",
  database: "taskflow_db",
  waitForConnections: true,
  allowPublicKeyRetrieval: true,
  connectionLimit: 10
});

module.exports = db.promise();