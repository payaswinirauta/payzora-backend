const mysql = require("mysql2");

const connection = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",       // add your MySQL password here if you set one
  database: "payzora"
});

connection.connect((err) => {
  if (err) {
    console.error(" MySQL connection failed:", err);
    return;
  }
  console.log(" Connected to MySQL database (payzora)");
});

module.exports = connection;
