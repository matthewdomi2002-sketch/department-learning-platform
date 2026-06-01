const mysql = require("mysql2");

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "department_learning_platform"
});

db.connect(function(error) {
  if (error) {
    console.log("Database connection failed");
    console.log(error);
  } else {
    console.log("Connected to MySQL database");
  }
});

module.exports = db;